const express = require('express');
const router = express.Router()
const {uploadImage} = require("../middleware/upload")


const{uploadImage : uploadImageController,getAllImages} = require("../controller/uploadController")
router.post('/upload-image',uploadImage.single('image'),uploadImageController)

module.exports = router