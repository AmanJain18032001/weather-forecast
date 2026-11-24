const weatherService = require("../services/weatherService");

const getWeather = async (req, res, next) => {
    try {
        const { city } = req.query;

        if (!city || city.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "City name is required"
            });
        }

        const weather = await weatherService.getWeatherByCity(
            city.trim()
        );

        res.status(200).json({
            success: true,
            data: weather
        });
    } catch (error) {
        next(error);
    }
};


const getForecast = async (req, res, next) => {
    try {
        const { city } = req.query;

        if (!city || city.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "City name is required"
            });
        }

        const forecast =
            await weatherService.getForecastByCity(
                city.trim()
            );

        res.status(200).json({
            success: true,
            data: forecast
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    getWeather,
    getForecast
};