const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 8080;

app.use(express.urlencoded({
    extended: false
}))
app.use(express.json())

app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"]
}))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello Server"
    })
})

app.listen(PORT, () => {
    console.log("App listening on port", PORT);
})