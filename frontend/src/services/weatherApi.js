import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const getWeather = async (city) => {
    const response = await axios.get(
        `${API_BASE_URL}/weather`,
        {
            params: {
                city
            }
        }
    );

    return response.data;
};

export const getForecast = async (city) => {
    const response = await axios.get(
        `${API_BASE_URL}/weather/forecast`,
        {
            params: {
                city
            }
        }
    );

    return response.data;
};