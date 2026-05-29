import { useState } from 'react'
import './App.css'
import WeatherDisplay from './Components/WeatherDisplay';
import WeatherSearch from './Components/WeatherSearch';

function App() {
  const [city, setCity] = useState('');

  return (
    <div className='App'>
      <h2>Weather Display</h2>
      <WeatherSearch setSearch={setCity}/>
      <WeatherDisplay city={city}/>
    </div>
  )
}

export default App
