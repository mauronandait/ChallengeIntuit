export interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

export interface CurrentWeather {
  localtime: string,
  temp_c: number;
  temp_max: number;
  temp_min: number;
  humidity: number;
  daily_chance_of_rain: number;
  condition: WeatherCondition;
}

export interface WeatherForecast {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    avghumidity: number;
    daily_chance_of_rain: number;
    condition: WeatherCondition;
  };
}

export interface WeatherLocation {
  name: string;
  country: string;
  localtime: string;
}

export interface WeatherResponse {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast?: {
    forecastday: WeatherForecast[];
  };
}
