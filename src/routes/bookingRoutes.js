const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const { createBookingSchema } = require("../validations/bookingValidation");

router.post("/",authorizeRoles("HOST","GUEST"),validate(createBookingSchema),bookingController.createBooking);
router.get("/",authorizeRoles("HOST","GUEST","ADMIN"),bookingController.getAllBookings);
router.get("/:id",authorizeRoles("HOST","GUEST","ADMIN"),bookingController.getBookingById);
router.delete("/:id",authorizeRoles("GUEST","ADMIN"),bookingController.cancelBookingById);

module.exports = router;