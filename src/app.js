
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Application is running!"
    });
});

// About API
app.get("/api/about", (req, res) => {
    res.json({
        project: "FlowCI",
        technology: "Node.js + Express"
    });
});

module.exports = app;
