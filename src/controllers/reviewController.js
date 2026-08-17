const reviewService = require("../services/reviewService");
const asyncHandler = require("../utils/asyncHandler");

exports.createReview = asyncHandler(async(req,res) => {
        const user  =req.user;
        const reviewData = req.body;
        const newReview = await reviewService.createReview(reviewData,user);

        return res.status(201).json({
            success : true,
            message : "Review created successfully.",
            data : newReview
        });
});

// ADMIN only :
exports.getAllReviews = asyncHandler(async(req,res) => {
        const reviews = await reviewService.getAllReviews();

        return res.status(200).json({
            success : true,
            message : "Reviews fetched successfully.",
            data : reviews
        });
});

exports.getReviewById = asyncHandler(async(req,res) => {
        const user = req.user;
        const id = Number(req.params.id);
        const reviews = await reviewService.getReviewById(id,user);
      
        return res.status(200).json({
            success : true,
            message : "Review fetched successfully",
            data : reviews
        });
});

exports.updateReviewById = asyncHandler(async(req,res) => {
        const user = req.user;
        const id = Number(req.params.id);
        const changeInReview = req.body;
        const updatedReview = await reviewService.editReview(id,user,changeInReview);

         return res.status(200).json({
            success : true,
            message : "Review updated successfully",
            data : updatedReview
        });
});

exports.deleteReviewById = asyncHandler(async(req,res) => {
        const user = req.user;
        const id = Number(req.params.id);
        const deletedReview = await reviewService.deleteReviewById(id,user);

        return res.status(200).json({
            success : true,
            message : "Review deleted successfully",
            data : deletedReview
        });
});