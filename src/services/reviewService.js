const prisma = require("../config/prismaClient");
const AppError = require("../errors/AppError");

exports.createReview = async(reviewData,user) => {
    
    const booking = await prisma.booking.findUnique({
        where : {
            id : reviewData.bookingId
        }
    });
    if(!booking){
        throw new AppError(404,"Booking not found.");
    }

    // only valid customer can review the property
    if(booking.userId !== user.id){
        throw new AppError(403,"You are not authorized to create a review.");
    }
    // Reviewing only after stay is over
    if(booking.bookingStatus !== "COMPLETED"){
        throw new AppError(409,"You can only review completed bookings.");
    }

    // one review for one booking
    const existingReview = await prisma.review.findUnique({
        where : {
            bookingId : reviewData.bookingId
        }
    });
    if(existingReview){
        throw new AppError(409,"Booking has already been reviewed.");
    }

    // rating validation
    if(reviewData.rating < 1 || reviewData.rating > 5){
       throw new AppError(400,"Rating must be between 1 and 5.");
    }

    return await prisma.review.create({
        data : reviewData
    });
}

exports.getAllReviews = async() => {
    return await prisma.review.findMany({
        include : {
            booking : true
        }
    });
}

exports.getReviewById = async(id,user) => {
    const reviewId = Number(id);
    const review = await prisma.review.findUnique({
        where : {
            id : reviewId
        },
        include : {
            booking : {
                include : {
                    property : true
                }
            }
        }
    });

    if(!review){
        throw new AppError(404,"Review not found.");
    }

    if(user.role === "ADMIN" ||
        review.booking.userId === user.id ||
        review.booking.property.ownerId === user.id
    ){
        return review;
    }
    throw new AppError(403,"You are not authorized to access this endpoint.");
}

exports.editReview = async (id, user, updatedReview) => {
    const reviewId = Number(id);

    if (!Number.isInteger(reviewId) || reviewId <= 0) {
        throw new AppError(400, "Invalid review id.");
    }
    const review = await prisma.review.findUnique({
        where: {
            id: reviewId
        },
        include: {
            booking: true
        }
    });

    if (!review) {
        throw new AppError(404,"Review not found.");
    }

    const isAdmin = user.role === "ADMIN";
    const isOwner = review.booking.userId === user.id;

    if (!(isAdmin || isOwner)) {
        throw new AppError(403,"You are not authorized to edit this review.");
    }

    if (Object.keys(updatedReview).length === 0) {
        throw new AppError(400,"At least one field must be provided.");
    }

    const allowedFields = ["rating", "comment"];

    const hasOnlyAllowedFields = Object.keys(updatedReview).every(key =>
        allowedFields.includes(key)
    );

    if (!hasOnlyAllowedFields) {
        throw new AppError(400,"Only 'rating' and 'comment' can be updated.");
    }

    return await prisma.review.update({
        where: {
            id: id
        },
        data: updatedReview
    });
};

exports.deleteReviewById = async(id,user) => {
    const review = await prisma.review.findUnique({
        where : {
            id : id
        },
        include : {
            booking : true
        }
    });
    if(!review){
        throw new AppError(404,"Review not found.");
    }
    if(user.role === "ADMIN" || review.booking.userId === user.id){
        return await prisma.review.delete({
            where : {
                id : id
            }
        });
    }
    throw new AppError(403,"You are unauthorized to delete this review.");
}