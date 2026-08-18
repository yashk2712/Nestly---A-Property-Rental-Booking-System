const express = require("express");

const router = express.Router();

const bookingController = require("../controllers/bookingController");
const { authorizeRoles } = require("../middlewares/authorization");
const { validate } = require("../middlewares/validationMiddleware");
const { createBookingSchema } = require("../validations/bookingValidation");

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a booking
 *     description: Creates a confirmed booking for a property after validating availability, guest capacity, booking dates, and ownership.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - checkIn
 *               - checkOut
 *               - numberOfGuests
 *             properties:
 *               propertyId:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *               checkIn:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-10T00:00:00.000Z"
 *               checkOut:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-14T00:00:00.000Z"
 *               numberOfGuests:
 *                 type: integer
 *                 minimum: 1
 *                 example: 2
 *     responses:
 *       201:
 *         description: Booking created successfully
 *       400:
 *         description: Invalid booking information, property capacity exceeded, own property booking, or property unavailable for selected dates
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized to create bookings
 *       404:
 *         description: User or property not found
 */
router.post(
    "/",
    authorizeRoles("HOST", "GUEST"),
    validate(createBookingSchema),
    bookingController.createBooking
);

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get bookings
 *     description: Retrieves bookings based on the authenticated user's role. Guests see their bookings, hosts see bookings for their properties, and admins can see all bookings.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bookings fetched successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized to access bookings
 */
router.get(
    "/",
    authorizeRoles("HOST", "GUEST", "ADMIN"),
    bookingController.getAllBookings
);

/**
 * @swagger
 * /bookings/{id}:
 *   get:
 *     summary: Get booking by ID
 *     description: Retrieves a specific booking. Guests can access their own bookings, hosts can access bookings for their properties, and admins can access any booking.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Booking ID
 *         schema:
 *           type: integer
 *           minimum: 1
 *         example: 1
 *     responses:
 *       200:
 *         description: Booking fetched successfully
 *       400:
 *         description: Invalid booking ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized to access this booking
 *       404:
 *         description: Booking not found
 */
router.get(
    "/:id",
    authorizeRoles("HOST", "GUEST", "ADMIN"),
    bookingController.getBookingById
);

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Cancel a booking
 *     description: Cancels an existing booking. Guests can cancel their own bookings, while admins can cancel any booking.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Booking ID
 *         schema:
 *           type: integer
 *           minimum: 1
 *         example: 1
 *     responses:
 *       200:
 *         description: Booking cancelled successfully
 *       400:
 *         description: Invalid booking ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized to cancel this booking
 *       404:
 *         description: Booking not found
 */
router.delete(
    "/:id",
    authorizeRoles("GUEST", "ADMIN"),
    bookingController.cancelBookingById
);

module.exports = router;