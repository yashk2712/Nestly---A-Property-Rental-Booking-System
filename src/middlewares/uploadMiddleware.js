const multer = require("multer");
const storage = multer.diskStorage({
    destination : function(req,file,cb){
        cb(null,"uploads/properties");      // location for storage
    },
    filename : function(req,file,cb){
        const uniqueName = Date.now() + "-"+file.originalname;
        cb(null,uniqueName);        // null : no error
    }
});

const fileFilter = (req,file,cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];
    allowedTypes.includes(file.mimetype) ? cb(null,true) : cb(new Error("Only JPG, PNG AND WEBP images are allowed."));
};

const upload = multer({
    storage,
    fileFilter,
    limits : {
        fileSize : 5 * 1024 * 1024      // 5 MB
    }
});

module.exports = upload;