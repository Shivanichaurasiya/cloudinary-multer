const uploadData = require("../models/user.model");
const getcontroller = async (req, res) => {
  try {
    const images = await uploadData.find().sort({ createdAt: -1 }) // latest first
    res.status(200).json({
      success: true,
      count: images.length,
      data: images
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error while fetching images",
      error: error.message
    })
  }
}
module.exports = { getcontroller } ;