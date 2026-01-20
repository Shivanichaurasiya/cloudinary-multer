const express= require('express');
const dotenv = require('dotenv');
dotenv.config()
const connectDB = require('./config/db')
const path = require("path")
const User = require("./models/user.model")
const uploadRouter = require("./routes/uploadRoute")
const cloudinary = require("./config/cloudinary")
const getRoute = require("./routes/getRoute")

//load .env file
// console.log("CLOUDINARY_API_KEY =>", process.env.CLOUDINARY_API_KEY)
// console.log("CLOUDINARY_API_SECRET =>", process.env.CLOUDINARY_API_SECRET)
const app = express();
connectDB()
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api",uploadRouter)
app.use("/api",getRoute)

const PORT = process.env.PORT || 8000
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, "public")))

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, "public", "indx.html"))
})
app.listen(PORT,()=>{
    console.log("server is running on http://localhost:5000")
})