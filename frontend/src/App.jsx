import { useState } from "react";

import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import {
    getWeather,
    getForecast
} from "./services/weatherApi";

function App() {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (city) => {
        try {
            setLoading(true);
            setError("");

            setWeather(null);
            setForecast([]);

            const weatherResponse = await getWeather(city);

            if (!weatherResponse.success) {
                throw new Error(
                    weatherResponse.message ||
                    "Unable to fetch weather"
                );
            }

            const forecastResponse = await getForecast(city);

            if (!forecastResponse.success) {
                throw new Error(
                    forecastResponse.message ||
                    "Unable to fetch forecast"
                );
            }

            setWeather(weatherResponse.data);

            setForecast(
                forecastResponse.data.forecast || []
            );

        } catch (error) {
            console.error("Weather error:", error);

            if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else if (error.message) {
                setError(error.message);
            } else {
                setError("Unable to fetch weather data");
            }

            setWeather(null);
            setForecast([]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="app">
            <div className="container">

                <header className="app-header">
                    <p className="eyebrow">
                        WEATHER DASHBOARD
                    </p>

                    <h1>
                        Weather Forecast
                    </h1>

                    <p className="subtitle">
                        Search any city to see current
                        weather and the 5-day forecast.
                    </p>
                </header>

                <SearchBar
                    onSearch={handleSearch}
                    loading={loading}
                />

                {loading && <Loading />}

                <ErrorMessage
                    message={error}
                />

                {!loading && !error && weather && (
                    <>
                        <WeatherCard
                            weather={weather}
                        />

                        <ForecastList
                            forecast={forecast}
                        />
                    </>
                )}

                {!loading && !error && !weather && (
                    <div className="empty-state">
                        <div className="empty-icon">
                            🌤️
                        </div>

                        <h2>
                            Search for a city
                        </h2>

                        <p>
                            Enter a city name above to see
                            current weather and the
                            5-day forecast.
                        </p>
                    </div>
                )}

            </div>
        </main>
    );
}

export default App;