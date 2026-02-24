import { useState } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = '13c3ecb910ed4d1691b173750262402';

  const getWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    try {
      setError('');
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setWeatherData(null);
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <div className="weather-wrapper">
        <h1>Weather App</h1>
        <form onSubmit={getWeather} className="search-form">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {error && <p className="error-msg">{error}</p>}

        {weatherData && <WeatherCard data={weatherData} />}
      </div>
    </div>
  );
}

export default App;
