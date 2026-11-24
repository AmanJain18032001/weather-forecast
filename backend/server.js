const express = require("express");
const cors = require("cors");

const env = require("./config/env");
const weatherRoutes = require("./routes/weatherRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Weather Forecast API"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Weather API server is running"
    });
});

// Weather routes
app.use("/api/weather", weatherRoutes);

// Error handling middleware
app.use(errorMiddleware);

// Start server
app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
});