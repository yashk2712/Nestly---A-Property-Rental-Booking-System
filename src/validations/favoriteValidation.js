const { z } = require("zod");

const createFavoriteSchema = z.object({
    propertyId: z.coerce.number().min(1)
}).strict();

module.exports = { createFavoriteSchema };