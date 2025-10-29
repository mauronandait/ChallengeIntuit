import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { City } from '../models/city.model';
import { CurrentWeather, WeatherForecast, WeatherLocation, WeatherResponse } from '../models/weather.model';
import { WeatherApiResponse } from '../models/weather-api.model';
import { DateUtils } from '../utils/date.utils';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WeatherApiService {
  private baseUrl = environment.weatherApiUrl;
  private apiKey = environment.weatherApiKey;

  constructor(private http: HttpClient) {}

  searchCities(cityName: string): Observable<City[]> {
    if (!cityName || cityName.length < 2) {
      return of([]);
    }

    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('q', cityName);

    return this.http.get<any>(`${this.baseUrl}/search.json`, { params })
      .pipe(
        map(response => {
          if (!response || !Array.isArray(response)) return [];
          return response.map((item: any) => ({
            city_name: item.name,
            country: item.country || '',
            latitude: item.lat,
            longitude: item.lon
          }));
        })
      );
  }

  getWeatherForecast(city: string, days: number = 6, date?: string): Observable<WeatherResponse> {
    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('lang', 'es')
      .set('q', city)
      .set('days', days.toString())

    return this.http.get<WeatherApiResponse>(`${this.baseUrl}/forecast.json`, { params })
      .pipe(
        map(response => this.transformForecastWeatherApiResponse(response))
      );
  }

  getHistoricalWeather(city: string, date: string): Observable<WeatherResponse> {
    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('lang', 'es')
      .set('q', city)
      .set('dt', date)
      .set('end_dt', DateUtils.sumDaysToDate(date, 5));

    return this.http.get<WeatherApiResponse>(`${this.baseUrl}/history.json`, { params })
      .pipe(
        map(response => this.transformForecastWeatherApiResponse(response, true))
      );
  }

  private mapForecastDay(day: WeatherForecast): WeatherForecast {
    return {
      date: day.date,
      day: {
        maxtemp_c: day.day.maxtemp_c,
        mintemp_c: day.day.mintemp_c,
        avghumidity: day.day.avghumidity,
        daily_chance_of_rain: day.day.daily_chance_of_rain,
        condition: {
          text: day.day.condition.text,
          icon: `https:${day.day.condition.icon}`,
          code: day.day.condition.code
        }
      }
    };
  }

  private mapLocation(data: WeatherApiResponse): WeatherLocation {
    return {
      name: data.location.name,
      country: data.location.country,
      localtime: data.location.localtime
    }
  }

  private transformForecastWeatherApiResponse(data: WeatherApiResponse, isHistorical: boolean = false): WeatherResponse {
    console.log(data);
    return {
      location: this.mapLocation(data),
      current: this.transformCurrentWeatherApiResponse(data, isHistorical),
      forecast: data.forecast ? {
        forecastday: data.forecast.forecastday.slice(1, 6).map(d => this.mapForecastDay(d))
      } : undefined
    };
  }

  private transformCurrentWeatherApiResponse(data: WeatherApiResponse, isHistorical: boolean): CurrentWeather {
    const forecastDay = data.forecast?.forecastday?.[0];
    const { day, date } = forecastDay || {};
    const { current, location } = data;
  
    const source = isHistorical ? day : current;
    const tempFallback = current?.temp_c ?? 0;
  
    return {
      localtime: isHistorical ? date : location.localtime,
      temp_c: isHistorical ? (day?.avgtemp_c ?? day?.maxtemp_c ?? 0) : (current?.temp_c ?? 0),
      temp_max: isHistorical ? (day?.maxtemp_c ?? 0) : (day?.maxtemp_c ?? tempFallback),
      temp_min: isHistorical ? (day?.mintemp_c ?? 0) : (day?.mintemp_c ?? tempFallback),
      humidity: isHistorical ? (day?.avghumidity ?? 0) : (current?.humidity ?? 0),
      daily_chance_of_rain: day?.daily_chance_of_rain ?? 0,
      condition: {
        text: source?.condition?.text ?? '',
        icon: source?.condition?.icon ? `https:${source.condition.icon}` : '',
        code: source?.condition?.code ?? 0
      }
    };
  }
}
