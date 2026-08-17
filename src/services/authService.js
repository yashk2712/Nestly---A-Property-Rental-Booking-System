const prisma = require("../config/prismaClient");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userSelect = {
            id: true,
            firstName: true,
            lastName: true,
            phoneNumber : true,
            email: true,
            createdAt: true,
            updatedAt: true
    };
const loginUserSelect = {
    ...userSelect,
    password : true,
    role : true
};


exports.loginUser = async(loginData) =>{
    const user = await prisma.user.findUnique({
        where : {
            email : loginData.email
        },
        select : loginUserSelect
    });
    if(!user){
        throw new Error("Invalid credentials.");
    }
    const isPasswordCorrect = await bcrypt.compare(
        loginData.password,
        user.password
    );
    if(!isPasswordCorrect){
        throw new Error("Invalid credentials.");
    }
    const token = jwt.sign(
        {// 1. Header
            id : user.id,
            role : user.role
        },
        // 2. Secret
        process.env.JWT_SECRET,
        // 3. expiry
        {
            expiresIn: "15m"
        }
    );
    return {
        token
    };
}