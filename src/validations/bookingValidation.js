const {z} = require("zod");

const createBookingSchema = z.object({
    propertyId : z.number().min(0),
    checkIn : z.coerce.date(),
    checkOut : z.coerce.date(),
    numberOfGuests : z.coerce.number().min(1)
}).refine(
    (data) => data.checkOut > data.checkIn,
    {
        message : "Check-out date must be after check-in date.",
        path: ["checkOut"]
    }
)
.strict();

module.exports = {createBookingSchema};