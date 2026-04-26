import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({ info }) {
    const HOT_URL = 'https://w.wallhaven.cc/full/nm/wallhaven-nm5lm1.jpg';
    const COLD_URL = 'https://w.wallhaven.cc/full/4l/wallhaven-4lk6yp.jpg';
    const RAIN_URL = 'https://w.wallhaven.cc/full/4x/wallhaven-4xk16v.jpg';

    const cardImage =
        info.humidity > 80
            ? RAIN_URL
            : info.temp > 15
                ? HOT_URL
                : COLD_URL;

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card className="weather-card" sx={{ maxWidth: 620, width: '100%' }}>
                    <CardMedia
                        sx={{ height: 188 }}
                        image={cardImage}
                        title="weather background"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div" className="city-title">
                            {info.city}{
                                info.humidity > 80
                                    ? <ThunderstormIcon className="city-icon" />
                                    : info.temp > 15
                                        ? <SunnyIcon className="city-icon" />
                                        : <AcUnitIcon className="city-icon" />
                            }
                        </Typography>
                        <Typography variant="body2" color="text.secondary" component="div" className="weather-lines">
                            <p>Temperature: {Math.round(info.temp)}&deg;C</p>
                            <p>Humidity: {info.humidity}%</p>
                            <p>Max Temperature: {Math.round(info.tempMax)}&deg;C</p>
                            <p>Min Temperature: {Math.round(info.tempMin)}&deg;C</p>
                            <p>
                                The weather is currently <i>{info.weather}</i>, with a feels-like
                                temperature of {Math.round(info.feelsLike)}&deg;C.
                            </p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
