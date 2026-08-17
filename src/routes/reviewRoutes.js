const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const { createReviewSchema, updateReviewSchema } = require("../validations/reviewValidation");

router.post("/",authorizeRoles("GUEST"),validate(createReviewSchema),reviewController.createReview);
router.get("/",reviewController.getAllReviews);
router.get("/:id",reviewController.getReviewById);
router.patch("/:id",authorizeRoles("ADMIN","GUEST"),validate(updateReviewSchema),reviewController.updateReviewById);
router.delete("/:id",reviewController.deleteReviewById);

module.exports = router;