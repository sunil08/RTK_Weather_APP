import { useState } from 'react';

const WeatherSearch = ({setSearch}) => {

  const [city, setCity] = useState('');

  const handleSearch = () => {
    setSearch(city);
  }

  return (
    <div>
      <input
        type='text'
        placeholder='Enter Location'
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  )
}

export default WeatherSearch
