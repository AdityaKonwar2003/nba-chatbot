const express = require("express");
const cors = require("cors");
require("dotenv").config();

const chatRoute = require("./routes/chat");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("Public"));

// Routes
app.use("/chat", chatRoute);

// Home page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/Public/index.html");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});