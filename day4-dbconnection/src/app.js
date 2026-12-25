const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const app = express();
const connectDb = require('./config');

connectDb();

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Listened to your request!");
});

module.exports = app;