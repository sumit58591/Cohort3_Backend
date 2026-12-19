const postModel = require("../models/post.model");
const sendFiles = require("../services/storage.service");

const createPost = async(req, res) => {
    try {
        let { caption } = req.body;
        let file = req.file;
        if(!caption || !file) return res.status(400).json({
            success: false,
            message: "Fields are required"
        });
        
        console.log("Buffer exists:", !!req.file?.buffer);
        const uploadImage = await sendFiles(file.buffer, file.originalname);
        console.log("File:", req.file);
        const post = await postModel.create({
            caption,
            image: uploadImage.url
        });
        
        console.log(caption);
        return res.status(200).json({
            success: true,
            data: post,
            message: "Post created successfully"
        });
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { createPost };