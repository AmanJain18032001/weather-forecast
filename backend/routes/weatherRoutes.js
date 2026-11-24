const express = require("express");

const {
    getWeather,
    getForecast
} = require("../controllers/weatherController");

const router = express.Router();


// Current weather
router.get("/", getWeather);


// 5-day forecast
router.get("/forecast", getForecast);


module.exports = router;