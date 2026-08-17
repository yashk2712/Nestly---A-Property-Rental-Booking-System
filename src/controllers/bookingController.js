const bookingService = require("../services/bookingService");
const asyncHandler = require("../utils/asyncHandler");

exports.createBooking = asyncHandler(async(req,res) => {
        const bookingData = req.body;
        const user = req.user;
        const booking = await bookingService.createBooking(bookingData,user);

        return res.status(201).json({
            success : true,
            message : "Booking created successfully.",
            data : booking
        });
});

exports.getAllBookings = asyncHandler(async(req,res) => {
        const user = req.user;
        const bookings = await bookingService.getAllBookings(user);
        return res.status(200).json({
            success : true,
            message : "Bookings fetched successfully",
            data : bookings
        });
});

exports.getBookingById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const user = req.user;
        const bookingById = await bookingService.getBookingById(id,user);

        return res.status(200).json({
            success : true,
            message : "Booking fetched successfully.",
            data : bookingById
        });
});


exports.cancelBookingById = asyncHandler(async (req, res) => {
        const id = req.params.id;
        const user = req.user;
        const deletedBooking = await bookingService.cancelBookingById(id,user);

        return res.status(200).json({
            success: true,
            message: "Booking cancelled successfully.",
            data: deletedBooking
        });
});