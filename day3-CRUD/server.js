const express = require('express');

const app = express();

// middleware for accepting JSON data
app.use(express.json());

let port = 3000;

let users = [];

// Post - Create
app.post("/create", (req, res) => {
    let body = req.body;
    users.push(body);
    res.send("Users saved successfully!");
});

// Get - Read
app.get("/", (req, res) => {
    res.send(users);
});

// Delete - Remove 
app.delete("/delete/:id", (req, res) => {
    let { id } = req.params;
    let userData = users.filter((val) => val.id !== id);
    users = userData;
    res.send("User deleted successfully!");
});

app.listen(port, () => {
    console.log(`Server is listening at port ${port}!`);
});