import { createWeatherApi } from "./WeatherApi";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
    reducer: {
        [createWeatherApi.reducerPath]: createWeatherApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(createWeatherApi.middleware)
})