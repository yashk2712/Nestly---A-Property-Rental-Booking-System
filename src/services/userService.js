const prisma = require("../config/prismaClient");
const AppError = require("../errors/AppError");
const bcrypt = require("bcrypt");
const sendWelcomeEmail = require("../utils/mailer");

const userSelect = {
            id: true,
            firstName: true,
            lastName: true,
            phoneNumber : true,
            email: true,
            role : true,
            createdAt: true,
            updatedAt: true
    };

exports.createUser = async(userData) => {
    const userExists = await prisma.user.findUnique({
        where : {
            email : userData.email
        }
    });
    if(userExists){
        throw new AppError(409,"User with given email already exists.")
    }

    const hashedPassword = await bcrypt.hash(userData.password,10);
    userData.password = hashedPassword;
    const user = await prisma.user.create({
        data : userData,
        select : userSelect
    });
    sendWelcomeEmail(user.email,user.firstName).catch((error) => {
        console.log("Failed to send welcome email: ",error.message);
    });
    return user;
}

exports.getAllUsers = async() => {
    return await prisma.user.findMany({
        select : userSelect
    });
}

exports.getUserById = async(id) =>{
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError(400,"Invalid user id.");
    }

    const user = await prisma.user.findUnique({
        where : {
            id : userId
        },
        select : userSelect
    });
    if(!user){
        throw new AppError(404,"User not found.");
    }
    return user;
}

exports.getCurrentUser = async(id) => {
    const user = await prisma.user.findUnique({
        where : {
            id : id
        },
        select : userSelect
    });
    if(!user){
        throw new AppError(404,"User not found.");
    }
    return user;
}

exports.updateUserById = async(id, user,data) =>{
    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError(400,"Invalid user id.");
    }

    const existingUser = await prisma.user.findUnique({
        where: {
            id: userId
        }
    });

    if (!existingUser) {
        throw new AppError(404,"User not found.");
    }

    if (user.role !== "ADMIN" && existingUser.id !== user.id) {
        throw new AppError(403,"Unauthorized access.");
    }

    return await prisma.user.update({
        where: {
            id: userId
        },
        data,
        select : userSelect
    });
}

exports.deleteUserById = async (id, user) => {
    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError(400,"Invalid user id.");
    }

    const existingUser = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select : userSelect
    });

    if (!existingUser) {
        throw new AppError(404,"User not found.");
    }

    if (user.role !== "ADMIN" && existingUser.id !== user.id) {
        throw new AppError(403,"Unauthorized access.");
    }

    return await prisma.user.delete({
        where: {
            id: userId
        }
    });
};