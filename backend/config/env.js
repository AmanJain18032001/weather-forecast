const dotenv = require("dotenv");

dotenv.config();

const env = {
    port: process.env.PORT || 5000,
    openWeatherApiKey: process.env.OPENWEATHER_API_KEY
};

module.exports = env;