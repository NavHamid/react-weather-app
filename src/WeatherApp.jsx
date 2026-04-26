import SearchBox from './SearchBox';
import InfoBox from './Infobox';
import { useState } from 'react';
import './App.css';

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 24.84,
        humidity: 47,
        temp: 25.05,
        tempMax: 25.05,
        tempMin: 25.05,
        weather: "haze"
    })

    let updateInfo = (result) => {
        setWeatherInfo(result);
    }

    return (
        <div className="weather-shell">
            <section className="weather-panel">
                <header className="weather-header">
                    <p className="weather-eyebrow">Live Conditions</p>
                    <h1 className="weather-title">Hamid's Weather Studio</h1>
                    <p className="weather-subtitle">
                        Pick any city and get a fresh, readable forecast in seconds.
                    </p>
                </header>
                <SearchBox updateInfo={updateInfo} />
                <InfoBox info={weatherInfo} />
            </section>
        </div>
    )
}