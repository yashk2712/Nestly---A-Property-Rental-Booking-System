const prisma = require("../config/prismaClient");
const AppError = require("../errors/AppError");

exports.createBooking = async(bookingData,User) => {   // check if user with ownerId exists, then check if property with propId exists
    const userId = User.id;
    const propertyId = bookingData.propertyId;
    
    const user = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });
    const property = await prisma.property.findUnique({
        where : {
            id : propertyId
        }
    });
    if (!user) {
        throw new AppError(404,"User not found.");
    }
    if (!property) {
        throw new AppError(404,"Property not found.");
    }

    if(property.ownerId === userId){
        throw new AppError(400,"You can't reserve your own property.");
    }

    // entities to validate : checkIn < checkOut ;  noOfguests <= property's maxGuests;    
    const checkIn = bookingData.checkIn;
    const checkOut = bookingData.checkOut;
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 *24);
    if (nights <= 0) {
        throw new AppError(400,"Invalid booking information.");
    }

    const guestCount = bookingData.numberOfGuests;
    if (guestCount > property.maxGuests){
        throw new AppError(400,"Number of guests exceeds property capacity.");
    }

        const overlappingBooking = await prisma.booking.findFirst({
        where: {
            propertyId: propertyId,
            bookingStatus: "CONFIRMED",
            checkOut: {
                gte: checkInDate
            },
            checkIn: {
                lte: checkOutDate
            }
        }
    });

    if (overlappingBooking) {
        throw new AppError(400,"Property is already reserved for the selected dates.");
    }

    const totalPrice = property.pricePerNight * nights;

    return await prisma.booking.create({
        data : {
            ...bookingData,
            userId : User.id,
            totalPrice,          //this overwrites any false / invalid price values sent by the client ex : totalPrice : 2
            checkIn : checkInDate,
            checkOut : checkOutDate,
            bookingStatus : "CONFIRMED",
            paymentStatus : "PENDING"
        }
    });
}

exports.getAllBookings = async(user) => {
    if(user.role === "ADMIN"){
        return await prisma.booking.findMany({
            include : {
                property : true
            }
        });
    }
    if(user.role === "GUEST"){
        return await prisma.booking.findMany({
            where : {
                userId : user.id
            },
            include : {
                property : true
            }
        });
    }
    if(user.role === "HOST"){
        return await prisma.booking.findMany({
            where : {
                property : {
                    ownerId : user.id
                }
            },
            include : {
                property : true
            }
        });
    }
    throw new AppError(403,"You are not authorized to access this endpoint.");
}

exports.getBookingById = async(id,user) => {
    const bookingId = Number(id);
    if (!Number.isInteger(bookingId) || bookingId <= 0){
        throw new AppError(400,"Invalid booking ID.");
    }
    const booking = await prisma.booking.findUnique({
        where : {
            id : bookingId
        },
        include : {
            property : true
        }
    });

    if(!booking){
        throw new AppError(404,"Booking not found.");
    }


    if(user.role === "ADMIN" || booking.property.ownerId === user.id || booking.userId === user.id){
        return booking;
    }

    throw new AppError(403,"You are not authorized to access this endpoint.");    
}

exports.cancelBookingById = async (id,user) => {
    const bookingId = Number(id);

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
        throw new AppError(400,"Invalid booking ID.");
    }

    const existingBooking = await prisma.booking.findUnique({
        where: {
            id: bookingId
        }
    });

    if (!existingBooking) {
        throw new AppError(404,"Booking not found.")
    }

    if(user.role === "ADMIN" || existingBooking.userId === user.id){
        return await prisma.booking.delete({
            where: {
                id: bookingId
            }
        });
    }    
    throw new AppError(403,"You are not authorized to cancel this booking.");
};