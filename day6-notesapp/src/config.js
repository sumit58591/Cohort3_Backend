const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongodb_uri);
        console.log("MongoDB connected!");
    } catch {
        console.log("Error connecting DB : ", error);
    }
}

module.exports = connectDB;