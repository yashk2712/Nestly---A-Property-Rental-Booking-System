const {z} = require("zod");

const createPropertySchema = z.object({
    title : z.string().min(3).max(100),
    description : z.string().max(50),
    pricePerNight : z.coerce.number().min(1),
    bedrooms : z.coerce.number().min(1),
    bathrooms : z.coerce.number().min(1),
    street : z.string(),
    state : z.string(),
    country : z.string(),
    city : z.string(),
    zipCode : z.coerce.string(),
    maxGuests : z.coerce.number().min(1),
    propertyType : z.enum(["APARTMENT", "HOUSE","VILLA","CITYHOME"]),
    amenities : z.string().optional()
}).strict();

const updatePropertySchema = createPropertySchema.partial();

module.exports = {createPropertySchema, updatePropertySchema};