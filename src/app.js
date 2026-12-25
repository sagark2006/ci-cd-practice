const express = require("express");

const app = express();

app.use(express.json());

// Home API
app.get("/", (req,res) => {
    res.send("Welcome to CI/CD Learning project!");
});

// Health check API
app.get("/api/health", (req,res)=>{
    res.status(200).json({
        success:true,
        message: "Application is running!"
    });
});

//About API
app.get("/api/about", (req, res)=>{
    res.json({
        project: "CI/CD Practice",
        technology:"Node.js + Express"
    });
});

module.exports = app;