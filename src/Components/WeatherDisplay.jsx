import { useGetWeatherByCityQuery } from '../Redux/WeatherApi'
import '../index.css'

const WeatherDisplay = ({city}) => {

  const {data, isLoading, error} = useGetWeatherByCityQuery(city, {skip: !city || city===''});

  if(isLoading){
    return <p>Loading...</p>
  }

  if(error){
    return <p>Error: {error.message}</p>
  }

  if(!data){
    return <p>Please enter city...</p>
  }

  const currentCondition = data?.current_condition[0];

  return (
    <div className='weather-display'>
      <h2>WeatherDisplay: {city}</h2>
      <div>Temp: {currentCondition.temp_C}</div>
      <div>Weather conditions: {currentCondition.weatherDesc[0].value}</div>
    </div>
  )
}

export default WeatherDisplay