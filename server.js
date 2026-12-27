require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch(error => {
    console.log(error);
});

app.get("/api/health", (req, res) => {
    res.json({
        message: "Social Media Server Running"
    });
});

app.listen(5001, () => {
    console.log("Server running on port 5001");
});