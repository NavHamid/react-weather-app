import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState('');
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "4df0b0dc9a387cd97fb35baff791ce36"

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json()

            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description

            }
            console.log(result)
            return result;


        }

        catch (err) {
            throw err;
        }
    }


    let handleChange = e => {
        setCity(e.target.value);
    };

    let handleSubmit = async (evt) => {
        try {
            evt.preventDefault();
            console.log(city);
            setCity("")

            let newinfo = await getWeatherInfo();
            updateInfo(newinfo);
        }

        catch (err) {
            setError(true);

        }
    }





    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit} className="search-form">
                <p className="search-label">Search by city</p>
                <TextField
                    id="city"
                    label="Enter city name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                    className="city-input"
                    fullWidth
                />
                <Button variant="contained" color="primary" type="submit" className="search-btn">
                    Get Forecast
                </Button>
                {error && <p className="error-text">City not found. Please try again.</p>}
            </form>
        </div>
    );
}
