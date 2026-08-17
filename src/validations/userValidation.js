const { z } = require("zod");

const createUserSchema = z.object({
    firstName : z.string().min(2).max(50).trim(),
    lastName : z.string().min(2).max(50).trim(),
    email : z.email(),
    password : z.string().min(8).regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
        "Password must contain uppercase, lowercase, number and special character."
    ),
    phoneNumber : z.string().regex(/^\+\d{10,15}$/,
    "Phone number must include country code (e.g. +919876543210)."),
    role : z.enum(["HOST","GUEST","ADMIN"])
    
}).strict();            // reject unknown data / data other than this


const updateUserSchema = z.object({
    firstName : z.string().min(2).max(50).trim(),
    lastname : z.string().min(2).max(50).trim(),
    email : z.email(),
    phoneNumber : z.string().regex(/^\+\d{10,15}$/,
    "Phone number must include country code (e.g. +919876543210).")
}).partial()            // any of the fields can be edited, not necessary all
  .strict();

module.exports = {createUserSchema , updateUserSchema};