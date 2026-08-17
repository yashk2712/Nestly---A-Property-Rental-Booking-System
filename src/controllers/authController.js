const authService = require("../services/authService");

exports.loginUser = async(req,res) => {
    try{
        const loginData = req.body;
        const token = await authService.loginUser(loginData);
        
        return res.status(200).json({
            success: true,
            data: token
        });
    } catch (error){
        return res.status(401).json({
            success : false,
            message : "Invalid login credentials."
        });
    }
}
