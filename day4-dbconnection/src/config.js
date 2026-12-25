const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://<username>:<password>@cohortcluster.njnleq9.mongodb.net/");
        
        console.log("MongoDB connect");
    } catch(error) {
        console.log("Error while connecting db", error);
    }
};

module.exports = connectDb;