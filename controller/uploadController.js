const uploadData = require("../models/user.model");
const uploadImage = async (req, res) => {
  try {
    // const { product_name, product_description, product_price } = req.body;
    if (!req.file) {
      return res.status(400).json({ massage: "No Image Upload" });
    }
    console.log("BODY =>", req.body);
    console.log("FILE =>", req.file);

  
    const newImage = await uploadData.create({
      product_name: req.body.product_name,
      product_description:req.body.product_description,
      product_price: req.body.product_price,
      url: req.file.path,
      publicId: req.file.filename,
      resourceType: "image",
      mimetype: req.file.mimetype,
    });

    res.status(201).json({
      message: "Image uploaded and saved",
      data: newImage,
    });
  } catch (error) {
    res.status(500).json({ error: error.massage });
  }
};


module.exports = { uploadImage };
