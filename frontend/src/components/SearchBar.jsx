import { useState } from "react";

function SearchBar({ onSearch, loading }) {
    const [city, setCity] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedCity = city.trim();

        if (!trimmedCity) {
            return;
        }

        onSearch(trimmedCity);
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter city name..."
                value={city}
                onChange={(event) => setCity(event.target.value)}
                disabled={loading}
            />

            <button
                type="submit"
                disabled={loading || !city.trim()}
            >
                {loading ? "Searching..." : "Search"}
            </button>
        </form>
    );
}

export default SearchBar;