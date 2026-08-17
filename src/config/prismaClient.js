const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
// PrismaClient class contains all of our created models
// prisma is the object we've created and will be using 

module.exports = prisma;