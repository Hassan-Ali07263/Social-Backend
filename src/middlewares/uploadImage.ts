import multer from "multer";
import path from "path";

const uploadImage = multer({
    storage: multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, "uploads/");
        },
        filename:function(req,file,cb){
            const extension=path.extname(file.originalname).toLocaleLowerCase();
            cb(null,file.fieldname+"-"+Date.now()+extension)
        }
    })
}).single("image");

export default uploadImage;