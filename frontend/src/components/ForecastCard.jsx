function ForecastCard({ day }) {
    const {
        date,
        temperature,
        minTemperature,
        maxTemperature,
        description,
        icon,
        humidity,
        windSpeed
    } = day;

    const iconUrl = icon
        ? `https://openweathermap.org/img/wn/${icon}@2x.png`
        : null;

    const formattedDate = new Date(
        `${date}T12:00:00`
    ).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric"
    });

    return (
        <article className="forecast-card">
            <div className="forecast-date">
                {formattedDate}
            </div>

            {iconUrl && (
                <img
                    src={iconUrl}
                    alt={description}
                    className="forecast-icon"
                />
            )}

            <h3>
                {temperature !== null
                    ? `${temperature}°C`
                    : "N/A"}
            </h3>

            <p className="forecast-description">
                {description}
            </p>

            <div className="forecast-range">
                <span>
                    ↓ {minTemperature}°
                </span>

                <span>
                    ↑ {maxTemperature}°
                </span>
            </div>

            <div className="forecast-extra">
                <span>
                    💧 {humidity}%
                </span>

                <span>
                    💨 {windSpeed} m/s
                </span>
            </div>
        </article>
    );
}

export default ForecastCard;