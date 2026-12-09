// const dns = require('node:dns');
// dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const notesRoute = require('./routes/notes.route');
const connectDB = require('./config');
connectDB();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Ok got your request!");
})

app.use('/notes', notesRoute);

module.exports = app;