function WeatherCard({ weather }) {
    if (!weather) {
        return null;
    }

    const {
        city,
        country,
        temperature,
        feelsLike,
        minTemperature,
        maxTemperature,
        description,
        icon,
        humidity,
        pressure,
        windSpeed,
        visibility,
        cloudiness
    } = weather;

    const iconUrl = icon
        ? `https://openweathermap.org/img/wn/${icon}@2x.png`
        : null;

    return (
        <section className="weather-card">
            <div className="weather-header">
                <div>
                    <h2>
                        {city}
                        {country ? `, ${country}` : ""}
                    </h2>

                    <p className="description">
                        {description}
                    </p>
                </div>

                {iconUrl && (
                    <img
                        src={iconUrl}
                        alt={description}
                        className="weather-icon"
                    />
                )}
            </div>

            <div className="temperature-section">
                <span className="temperature">
                    {Math.round(temperature)}°C
                </span>

                <p>
                    Feels like {Math.round(feelsLike)}°C
                </p>
            </div>

            <div className="weather-details">
                <div className="weather-detail">
                    <span>💧</span>
                    <div>
                        <small>Humidity</small>
                        <strong>{humidity}%</strong>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>💨</span>
                    <div>
                        <small>Wind</small>
                        <strong>{windSpeed} m/s</strong>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>🌡️</span>
                    <div>
                        <small>Min / Max</small>
                        <strong>
                            {Math.round(minTemperature)}° /
                            {Math.round(maxTemperature)}°
                        </strong>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>🔵</span>
                    <div>
                        <small>Pressure</small>
                        <strong>{pressure} hPa</strong>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>👁️</span>
                    <div>
                        <small>Visibility</small>
                        <strong>
                            {visibility
                                ? `${(visibility / 1000).toFixed(1)} km`
                                : "N/A"}
                        </strong>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>☁️</span>
                    <div>
                        <small>Cloudiness</small>
                        <strong>{cloudiness}%</strong>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WeatherCard;