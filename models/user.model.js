const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    product_name:{
        type:String,
        required:true
    },
    product_description:{
        type:String,
        required:true
    },
    product_price:{
        type:String,
        required:true
    },
    url:{
        type:String,
        require:true
    },
    publicId:{
        type:String,
        required:true
    },
    resourceType :{
        type:String,
        require:true
    },
    mimetype:{
        type:String,


    }

})
module.exports = mongoose.model("user",userSchema)