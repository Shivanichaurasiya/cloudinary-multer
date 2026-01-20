const multer = require('multer');
const {CloudinaryStorage} = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

//======= image uploading code ======= 

const imageStorage = new CloudinaryStorage({
    cloudinary,
    params:{
        folder:"image",
        resourse_type:"image",
        allowed_formate:["jpg","jpeg","png","webp"]
    }
})
const uploadImage = multer({
    storage:imageStorage,
    limits:{fileSize:5*1024*1024}, // 5mb
})

module.exports = {uploadImage};