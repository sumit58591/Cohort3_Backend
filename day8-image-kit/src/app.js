const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const dotenv = require('dotenv');
dotenv.config();
const postRoutes = require("./routes/post.route");
const express = require('express');

const app = express();

app.use('/post', postRoutes);

module.exports = app;