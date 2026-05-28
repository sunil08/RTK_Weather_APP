import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query'

export const createWeatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({baseUrl: 'https://wttr.in/'}),
    endpoints: (builder) => ({
        getWeatherBycity: builder.query({
            query: (city) => `${city}?format=j1`
        })
    }) 
})