const fs = require("fs");
const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error.";

    if(req.file){
        fs.unlink(req.file.path,(err)=>{
            if(err){
                console.log("Failed to delete uploaded file : ",err);
            }
        });
    }

    res.status(statusCode).json({
        success : false,
        message
    });
};

module.exports = errorHandler;