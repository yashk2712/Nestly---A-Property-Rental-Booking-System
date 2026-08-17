const userService = require("../services/userService");
const asyncHandler = require("../utils/asyncHandler");

exports.createUser = asyncHandler(async(req, res) => {
        const userData = req.body;
        const user = await userService.createUser(userData);        //stores anything returned by Service 
       
        return res.status(201).json({
            success : true,
            message : "User created successfully.",
            data : user
        });
    });

exports.getAllUsers = asyncHandler(async(req,res) => {
        const User = await userService.getAllUsers();

        return res.status(200).json({
            success : true,
            message : "Users fetched successfully.",
            data : User
        });
});

exports.getUserById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const userById = await userService.getUserById(id);
        
        return res.status(200).json({                           //user returned successfully
            success : true,
            message : "User fetched successfully.",
            data : userById
        });
});

exports.getCurrentUser = asyncHandler(async(req,res) => {
        const id = req.user.id;
        const user = await userService.getCurrentUser(id);

        return res.status(200).json({
            success : true,
            message : "Current user fetched successfully.",
            data : user
        });
});

exports.updateUserById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const user = req.user;
        const updatedData = req.body;
        const updatedUser = await userService.updateUserById(id,user,updatedData);

        return res.status(200).json({
            success : true,
            message : "User data updated successfully.",
            data : updatedUser
        });
    });

exports.deleteUserById = asyncHandler(async(req,res) => {
        const id = req.params.id;
        const user = req.user;
        const deletedUser = await userService.deleteUserById(id,user);

    return res.status(200).json({
        success : true,
        message : "User deleted successfully.",
        data : deletedUser
    });
});