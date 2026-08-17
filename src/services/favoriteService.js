const prisma = require("../config/prismaClient");
const AppError = require("../errors/AppError");

exports.createFavorite = async(user,favoriteData) => {
    const property = await prisma.property.findUnique({
        where : {
            id : favoriteData.propertyId
        }
    });
    if(!property){
        throw new AppError(404,"Property not found.");
    }
    const existingFavorite = await prisma.favorite.findUnique({
        where : {
            userId_propertyId : {
                userId : user.id,
                propertyId : favoriteData.propertyId
            }
        }
    });
    if(existingFavorite){
        throw new AppError(409,"This property is already in your favorites.");
    }
    return await prisma.favorite.create({
        data : {
            userId : user.id,
            propertyId : favoriteData.propertyId    
        }
    });
}

exports.getMyFavorites = async(user) => {
    return await prisma.favorite.findMany({
            where : {
                userId : user.id
            },
            include : {
                property : true
            }
        });
}

exports.deleteFavoriteById = async(propertyId,user) => {
    const property = await prisma.property.findUnique({
        where : {
            id : propertyId
        }
    });
    if(!property){
        throw new AppError(404,"Property not found.");
    }
    const favorite = await prisma.favorite.findUnique({
        where : {
            userId_propertyId : {
                userId : user.id,
                propertyId : propertyId
            }
        }
    });
    if(!favorite){
        throw new AppError(404,"Property is not in your favorites.");
    }
    return await prisma.favorite.delete({
        where : {
            id : favorite.id
        }
    });
}
