# 🌤️ Weather Forecast Application

A modern, responsive **full-stack weather forecasting application** built with **React.js, Node.js, Express.js, and OpenWeatherMap API**.

The application allows users to search for any city and view its current weather conditions along with a **5-day weather forecast**.

---

## 🚀 Features

- 🔍 Search weather by city name
- 🌡️ Current temperature
- 🤗 Feels-like temperature
- 🌡️ Minimum and maximum temperature
- 💧 Humidity
- 💨 Wind speed
- 🔵 Atmospheric pressure
- 👁️ Visibility
- ☁️ Cloudiness
- 🌦️ Weather condition and weather icon
- 📅 5-day forecast
- 📱 Responsive design
- ⚡ REST API architecture
- 🔐 API key protected on backend
- ❌ Proper error handling
- ⏳ Loading state
- 🌐 Backend proxy for OpenWeatherMap API

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Backend

- Node.js
- Express.js
- Axios
- CORS
- dotenv

### External API

- OpenWeatherMap API

---

## 📁 Project Structure

```text
weather-forecast-app/
│
├── backend/
│   ├── config/
│   │   └── env.js
│   │
│   ├── controllers/
│   │   └── weatherController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── routes/
│   │   └── weatherRoutes.js
│   │
│   ├── services/
│   │   └── weatherService.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── ForecastCard.jsx
│   │   │   ├── ForecastList.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── WeatherCard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── weatherApi.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/weather-forecast-app.git
```

Move into the project:

```bash
cd weather-forecast-app
```

---

## 🔧 Backend Setup

Open a terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Replace:

```text
your_openweathermap_api_key
```

with your actual OpenWeatherMap API key.

### Start Backend

Development mode:

```bash
npm run dev
```

Or production mode:

```bash
npm start
```

Backend will run on:

```text
http://localhost:5000
```

---

## 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend will normally run on:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Health Check

```http
GET /api/health
```

Example:

```text
http://localhost:5000/api/health
```

---

### Current Weather

```http
GET /api/weather?city=Delhi
```

Example:

```text
http://localhost:5000/api/weather?city=Delhi
```

---

### 5-Day Forecast

```http
GET /api/weather/forecast?city=Delhi
```

Example:

```text
http://localhost:5000/api/weather/forecast?city=Delhi
```

---

## 🔐 Environment Variables

The OpenWeatherMap API key is stored only on the backend.

Example:

```env
PORT=5000
OPENWEATHER_API_KEY=your_api_key
```

The `.env` file should **never be committed to GitHub**.

Make sure `.gitignore` contains:

```gitignore
node_modules/
.env
*.log
dist/
build/
```

---

## 🔄 Application Flow

```text
User
  │
  ▼
React Frontend
  │
  │ Axios Request
  ▼
Express Backend
  │
  │ API Request
  ▼
OpenWeatherMap API
  │
  │ Weather Data
  ▼
Express Backend
  │
  │ JSON Response
  ▼
React Frontend
  │
  ▼
Weather Dashboard
```

---

## 📊 Current Weather Data

The application displays:

- City
- Country
- Temperature
- Feels-like temperature
- Minimum temperature
- Maximum temperature
- Weather description
- Weather icon
- Humidity
- Atmospheric pressure
- Wind speed
- Visibility
- Cloudiness

---

## 📅 Forecast

The application processes OpenWeatherMap forecast data and displays:

- Date
- Average temperature
- Minimum temperature
- Maximum temperature
- Weather condition
- Weather icon
- Humidity
- Wind speed

---

## 📱 Responsive Design

The application is designed to work across:

- 💻 Desktop
- 💻 Laptop
- 📱 Mobile
- 📲 Tablet

The forecast cards automatically adjust based on screen size.

---

## 🧪 Testing

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Then open:

```text
http://localhost:5173
```

Search for a city such as:

```text
Delhi
```

Other cities can also be tested:

```text
Mumbai
London
New York
Tokyo
Paris
Bangalore
```

---

## 🔮 Future Improvements

Planned improvements can include:

- 🌙 Dark mode
- 📍 Current location weather
- 🗺️ Interactive weather map
- ⭐ Favorite cities
- 🕒 Recent searches
- 🌡️ Celsius/Fahrenheit switch
- 🌅 Sunrise and sunset information
- 📊 Weather charts
- 💾 Server-side caching
- 🔄 Automatic weather refresh
- 🔔 Weather alerts
- 🚀 Production deployment
- 🧪 Automated testing

---

## 🎯 Learning Objectives

This project demonstrates practical full-stack development concepts:

- React component architecture
- React state management
- REST API integration
- Express.js backend development
- Axios HTTP requests
- Async/await
- Environment variables
- API security
- Backend API proxy
- Error handling
- Responsive CSS
- Frontend/backend separation
- External API integration

---


## 👨‍💻 Author

**Aman Jain**

---

