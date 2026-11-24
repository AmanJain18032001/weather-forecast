const axios = require("axios");
const env = require("../config/env");

const getWeatherByCity = async (city) => {
    if (!env.openWeatherApiKey) {
        const error = new Error(
            "OpenWeatherMap API key is not configured"
        );

        error.statusCode = 500;
        error.code = "API_KEY_MISSING";

        throw error;
    }

    try {
        const response = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    q: city,
                    appid: env.openWeatherApiKey,
                    units: "metric"
                },
                timeout: 10000
            }
        );

        const data = response.data;

        return {
            city: data.name,
            country: data.sys?.country || null,
            temperature: data.main?.temp ?? null,
            feelsLike: data.main?.feels_like ?? null,
            minTemperature: data.main?.temp_min ?? null,
            maxTemperature: data.main?.temp_max ?? null,
            description:
                data.weather?.[0]?.description || "Unavailable",
            weatherMain:
                data.weather?.[0]?.main || "Unknown",
            icon: data.weather?.[0]?.icon || null,
            humidity: data.main?.humidity ?? null,
            pressure: data.main?.pressure ?? null,
            windSpeed: data.wind?.speed ?? null,
            windDirection: data.wind?.deg ?? null,
            visibility: data.visibility ?? null,
            cloudiness: data.clouds?.all ?? null,
            coordinates: {
                latitude: data.coord?.lat ?? null,
                longitude: data.coord?.lon ?? null
            }
        };
    } catch (error) {
        throw normalizeWeatherError(error);
    }
};


/*
 * Get 5-day forecast
 */
const getForecastByCity = async (city) => {
    if (!env.openWeatherApiKey) {
        const error = new Error(
            "OpenWeatherMap API key is not configured"
        );

        error.statusCode = 500;
        error.code = "API_KEY_MISSING";

        throw error;
    }

    try {
        const response = await axios.get(
            "https://api.openweathermap.org/data/2.5/forecast",
            {
                params: {
                    q: city,
                    appid: env.openWeatherApiKey,
                    units: "metric"
                },
                timeout: 10000
            }
        );

        const data = response.data;

        return {
            city: data.city?.name || city,
            country: data.city?.country || null,
            forecast: formatForecast(data.list || [])
        };
    } catch (error) {
        throw normalizeWeatherError(error);
    }
};


/*
 * Convert OpenWeather 3-hour data
 * into daily forecast data.
 */
const formatForecast = (forecastList) => {
    const groupedByDate = {};

    forecastList.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];

        if (!groupedByDate[date]) {
            groupedByDate[date] = [];
        }

        groupedByDate[date].push(item);
    });

    return Object.entries(groupedByDate)
        .slice(0, 5)
        .map(([date, entries]) => {
            const temperatures = entries
                .map((entry) => entry.main?.temp)
                .filter((temp) => typeof temp === "number");

            const averageTemperature =
                temperatures.length > 0
                    ? temperatures.reduce(
                        (sum, temp) => sum + temp,
                        0
                    ) / temperatures.length
                    : null;

            const representativeEntry =
                entries.find((entry) =>
                    entry.dt_txt.includes("12:00:00")
                ) || entries[Math.floor(entries.length / 2)];

            return {
                date,
                temperature:
                    averageTemperature !== null
                        ? Math.round(averageTemperature)
                        : null,
                minTemperature:
                    Math.min(
                        ...temperatures
                    ) !== Infinity
                        ? Math.round(Math.min(...temperatures))
                        : null,
                maxTemperature:
                    Math.max(
                        ...temperatures
                    ) !== -Infinity
                        ? Math.round(Math.max(...temperatures))
                        : null,
                description:
                    representativeEntry?.weather?.[0]
                        ?.description || "Unavailable",
                weatherMain:
                    representativeEntry?.weather?.[0]
                        ?.main || "Unknown",
                icon:
                    representativeEntry?.weather?.[0]
                        ?.icon || null,
                humidity:
                    representativeEntry?.main?.humidity ?? null,
                windSpeed:
                    representativeEntry?.wind?.speed ?? null
            };
        });
};


/*
 * Normalize API/network errors
 */
const normalizeWeatherError = (error) => {
    if (error.response) {
        const status = error.response.status;

        if (status === 401) {
            const apiError = new Error(
                "Invalid OpenWeatherMap API key"
            );

            apiError.statusCode = 500;
            apiError.code = "INVALID_API_KEY";

            return apiError;
        }

        if (status === 404) {
            const cityError = new Error(
                "City not found"
            );

            cityError.statusCode = 404;
            cityError.code = "CITY_NOT_FOUND";

            return cityError;
        }

        if (status === 429) {
            const rateError = new Error(
                "Weather API rate limit exceeded"
            );

            rateError.statusCode = 429;
            rateError.code = "RATE_LIMIT";

            return rateError;
        }

        const apiError = new Error(
            "Weather service returned an error"
        );

        apiError.statusCode = 502;
        apiError.code = "WEATHER_API_ERROR";

        return apiError;
    }

    if (error.code === "ECONNABORTED") {
        const timeoutError = new Error(
            "Weather API request timed out"
        );

        timeoutError.statusCode = 504;
        timeoutError.code = "WEATHER_API_TIMEOUT";

        return timeoutError;
    }

    const networkError = new Error(
        "Unable to connect to weather service"
    );

    networkError.statusCode = 503;
    networkError.code = "WEATHER_API_UNAVAILABLE";

    return networkError;
};


module.exports = {
    getWeatherByCity,
    getForecastByCity
};