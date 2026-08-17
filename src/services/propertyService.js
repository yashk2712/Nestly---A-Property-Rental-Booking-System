const prisma = require("../config/prismaClient");
const AppError = require("../errors/AppError");
const redisClient = require("../utils/redis");

exports.createProperty = async(propertyData, ownerId) => {
    const id = Number(ownerId);
    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(400,"Invalid owner id.");
    }
    const owner = await prisma.user.findUnique({
        where : {
            id : id
        }
    });
    if (!owner){
        throw new AppError(404,"Owner not found.");
    }
    const property = await prisma.property.create({
        data : {
            ...propertyData,
            ownerId 
        }
    });
    await redisClient.del("properties");
    return property;
}

exports.getAllProperties = async() => {
    const redisData = await redisClient.get("properties");
    if(redisData){
        console.log("Cache HIT !");
        return JSON.parse(redisData);
    }
    console.log("Cache MISS !");
    const postgresData = await prisma.property.findMany();

    await redisClient.set("properties",JSON.stringify(postgresData),{
        EX : 300        // 300 seconds == 5 mins
    }); //     key          value           expiry
   
    return postgresData;
}


exports.getPropertyById = async(id) => {
    const propertyId = Number(id);
    if (!Number.isInteger(propertyId) || propertyId <= 0){
        throw new AppError(400,"Invalid property id.")
    }
    const property = await prisma.property.findUnique({
        where : {
            id : propertyId
        }
    });
    if(!property){
        throw new AppError(404,"Property not found.");
    }
    return property;
}

exports.updatePropertyById = async(id,user,updateInProperty) => {
    const propertyId = Number(id);
    if (!Number.isInteger(propertyId) || propertyId <= 0){
        throw new AppError(400,"Invalid property id");
    }
   const property = await prisma.property.findUnique({
    where : {
        id : propertyId
    }
   });
   if (!property){
    throw new AppError(404,"Property not found.");
   }

   if(user.role !== "ADMIN" && property.ownerId !== user.id){
       throw new AppError(403,"You are not authorized to update this property.");
   }

     return await prisma.property.update({
           where : {
               id : propertyId
           },
           data : updateInProperty
        });
        await redisClient.del("properties");
}

exports.deletePropertyById = async(id,user) => {
    const propertyId = Number(id);
    if (!Number.isInteger(propertyId) || propertyId <= 0){
        throw new AppError(400,"Invalid property id");
    }
   const property = await prisma.property.findUnique({
    where : {
        id : propertyId
    }
   });
   if (!property){
    throw new AppError(404,"Property not found.");
   }
   if(user.role !== "ADMIN" && property.ownerId !== user.id){
       throw new AppError(403,"You are not authorized to delete this property.");
    }

    return await prisma.property.delete({
        where : {
            id : propertyId
        }
    });
    await redisClient.del("properties");
}