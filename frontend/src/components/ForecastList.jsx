import ForecastCard from "./ForecastCard";

function ForecastList({ forecast }) {
    if (!forecast || forecast.length === 0) {
        return null;
    }

    return (
        <section className="forecast-section">
            <div className="section-heading">
                <p className="eyebrow">
                    UPCOMING WEATHER
                </p>

                <h2>5-Day Forecast</h2>
            </div>

            <div className="forecast-grid">
                {forecast.map((day) => (
                    <ForecastCard
                        key={day.date}
                        day={day}
                    />
                ))}
            </div>
        </section>
    );
}

export default ForecastList;