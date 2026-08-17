const {z} = require("zod");

const createReviewSchema = z.object({
    bookingId : z.coerce.number().min(1),
    rating : z.coerce.number().min(1).max(5),
    comment : z.string().max(100)
}).strict();

const updateReviewSchema = z.object({
    rating : z.coerce.number().min(1).max(5),
    comment : z.string().min(5).max(100)
}).partial().strict();

module.exports = {createReviewSchema , updateReviewSchema};