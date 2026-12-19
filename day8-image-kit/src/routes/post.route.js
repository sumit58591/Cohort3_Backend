const express = require('express');
const upload = require('../config/multer.config');
const { createPost } = require('../controllers/post.controller');
const router = express.Router();

router.post("/create", upload.single('image') , createPost);

module.exports = router;