const favoriteService = require("../services/favoriteService");
const asyncHandler = require("../utils/asyncHandler");

exports.createFavorite = asyncHandler(async(req,res) => {
        const user = req.user;
        const favoriteData = req.body;
        const favorite = await favoriteService.createFavorite(user,favoriteData);
       
        return res.status(201).json({
            success : true,
            message : "Property favorited successfully.",
            data : favorite
        });
});

exports.getMyFavorites = asyncHandler(async(req,res) => {
        const user = req.user;
        const favorites = await favoriteService.getMyFavorites(user);
        
        return res.status(200).json({
            success : true,
            message : "Favorites fetched successfully.",
            data : favorites
        });
});

exports.deleteFavoriteById = asyncHandler(async(req,res) => {
        const propertyId = Number(req.params.propertyId);
        const user = req.user;
        const deletedFavorite = await favoriteService.deleteFavoriteById(propertyId,user);

        return res.status(200).json({
            success : true,
            message : "Property deleted from favorites.",
            data : deletedFavorite
        });
});

