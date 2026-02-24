import React from 'react';

const WeatherCard = ({ data }) => {
    const { location, current } = data;

    // Format date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    // The location.localtime is "YYYY-MM-DD HH:MM", we can just use the current date
    const currentDate = new Date().toLocaleDateString(undefined, dateOptions);

    // WeatherAPI provides the direct icon URL (add https: if missing)
    const iconUrl = current.condition.icon.startsWith('http')
        ? current.condition.icon
        : `https:${current.condition.icon}`;

    return (
        <div className="weather-card">
            <h2 className="location">{location.name}, {location.country}</h2>
            <div className="date">{currentDate}</div>

            <div className="temperature">
                <img src={iconUrl} alt={current.condition.text} className="weather-icon" />
                <div className="temp-value">{Math.round(current.temp_c)}</div>
                <div className="temp-unit">°C</div>
            </div>

            <div className="condition">{current.condition.text}</div>

            <div className="details">
                <div className="detail-item">
                    <span className="detail-label">Feels Like</span>
                    <span className="detail-value">{Math.round(current.feelslike_c)}°C</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Humidity</span>
                    <span className="detail-value">{current.humidity}%</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Wind</span>
                    <span className="detail-value">{Math.round(current.wind_kph)} km/h</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
