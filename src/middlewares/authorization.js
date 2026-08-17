exports.authorizeRoles = (...allowedRoles) => {
    return (req,res,next) => {
        const role = req.user.role;
        if (allowedRoles.includes(role)){
            next();
        } else {
            return res.status(403).json({
                success : false,
                message : "Unauthorized access request."
            });
        }
    };
};