# Weather Studio

A clean and modern weather app built with React, Vite, and Material UI.

This project lets you search any city and instantly view live weather details like temperature, humidity, and feels-like conditions.

## Features

- Search weather by city name
- Real-time weather data from OpenWeather API
- Dynamic weather card with image and condition icon
- Responsive layout for desktop and mobile
- Modern custom UI styling with smooth visual effects

## Tech Stack

- React 19
- Vite 7
- Material UI (MUI)
- OpenWeather API

## Getting Started

### 1. Clone the project

```bash
git clone <your-repo-url>
cd mini-project-react
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will run locally on the URL shown in your terminal (usually http://localhost:5173).

## Available Scripts

- npm run dev: Start local development server
- npm run build: Build production bundle
- npm run preview: Preview production build locally
- npm run lint: Run ESLint

## Project Structure

```text
mini-project-react/
	public/
	src/
		App.jsx
		App.css
		WeatherApp.jsx
		SearchBox.jsx
		SearchBox.css
		Infobox.jsx
		InfoBox.css
		main.jsx
		index.css
	package.json
	vite.config.js
	README.md
```

## API Configuration

This app uses OpenWeather API in SearchBox component.

Current implementation has API key directly in source for quick learning/demo use. For production, move it to environment variables.

Recommended approach:

1. Create .env file at project root
2. Add your key:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

3. Read it in code with:

```js
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
```

## Future Improvements

- Add loading state while fetching weather
- Clear error message automatically on new search
- Add unit toggle (Celsius/Fahrenheit)
- Add weather details like wind speed and pressure
- Save recent searches

## Author

Hamid Ansari
