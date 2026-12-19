const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    caption: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {timestamps: true});

const postModel = mongoose.model("posts", postSchema);

module.exports = postModel;