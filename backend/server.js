const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Handle form
app.post("/submit", (req, res) => {
    res.send(`Hello ${req.body.name}, data received!`);
});

app.listen(3000, () => console.log("Server running"));