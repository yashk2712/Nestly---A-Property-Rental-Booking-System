const propertyService = require("../services/propertyService");
const asyncHandler = require("../utils/asyncHandler");

exports.createProperty = asyncHandler(async(req,res) => {
        const propertyData = req.body;
        if(req.file){
            propertyData.image = req.file.path;
        }
        const ownerId = req.user.id;
        const property = await propertyService.createProperty(propertyData,ownerId);
        
        return res.status(201).json({
            success : true,
            message : "Property created successfully.",
            data : property
        });
});

exports.getAllProperties = asyncHandler(async(req,res) => {
        const properties = await propertyService.getAllProperties();
       
        return res.status(200).json({
            success : true,
            message : "Properties fetched successfully",
            data : properties
        });
});


exports.getPropertyById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const propertyById = await propertyService.getPropertyById(id);
        
        return res.status(200).json({
            success : true,
            message : "Property fetched successfully",
            data : propertyById
        });
});

exports.updatePropertyById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const user = req.user;
        const updateInProperty = req.body;
        const updatedProperty = await propertyService.updatePropertyById(id, user, updateInProperty);

        return res.status(200).json({
            success : true,
            message : "Property updated successfully",
            data : updatedProperty
        });
});

exports.deletePropertyById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const user = req.user;
        const deletedProperty = await propertyService.deletePropertyById(id,user);
       
        return res.status(200).json({
            success : true,
            message : "Property deleted successfully.",
            data : deletedProperty
        });
});