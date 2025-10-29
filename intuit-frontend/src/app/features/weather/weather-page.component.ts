import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { debounceTime, distinctUntilChanged, switchMap, catchError, of } from 'rxjs';
import { WeatherApiService } from '../../core/services/weather-api.service';
import { CacheService } from '../../core/services/cache.service';
import { City } from '../../core/models/city.model';
import { WeatherResponse } from '../../core/models/weather.model';
import { DateUtils } from '../../core/utils/date.utils';

@Component({
  selector: 'app-weather-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.css'
})
export class WeatherPageComponent {
  searchControl = new FormControl('');
  cities: City[] = [];
  filteredCities: City[] = [];
  selectedCity: City | null = null;
  weatherData: WeatherResponse | null = null;
  isLoading = false;
  isSearching = false;
  showHistoricalSearch = false;
  minDate = new Date(2010, 0, 1);
  maxDate = new Date();
  historicalDate: Date | null = null;
  errorMessage: string | null = null;

  constructor(
    private weatherApiService: WeatherApiService,
    private cacheService: CacheService
  ) {
    this.setupSearchSubscription();
  }

  private setupSearchSubscription(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(searchTerm => {
          if (!searchTerm || searchTerm.length < 2) {
            this.filteredCities = [];
            return of([]);
          }
          this.isSearching = true;
          return this.weatherApiService.searchCities(searchTerm)
            .pipe(
              catchError(error => {
                console.error('Error buscando ciudades:', error);
                this.errorMessage = 'Error al buscar ciudades. Intenta nuevamente.';
                return of([]);
              })
            );
        })
      )
      .subscribe({
        next: (cities) => {
          this.filteredCities = cities;
          this.isSearching = false;
        },
        error: (error) => {
          console.error('Error:', error);
          this.isSearching = false;
          this.errorMessage = 'Error al buscar ciudades. Intenta nuevamente.';
        }
      });
  }

  displayCity(city: City): string {
    return city ? `${city.city_name}, ${city.country}` : '';
  }

  onCitySelected(city: City): void {
    this.selectedCity = city;
    this.searchControl.setValue(this.displayCity(city), { emitEvent: false });
    this.filteredCities = [];
    this.loadWeatherData(city);
  }

  loadWeatherData(city: City, date?: string): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.weatherData = null;

    const cityKey = this.generateCacheKey(city, date);
    const cachedData = this.cacheService.get<WeatherResponse>(cityKey);

    if (cachedData) {
      this.weatherData = cachedData;
      this.isLoading = false;
      return;
    }

    const request = date 
      ? this.weatherApiService.getHistoricalWeather(city.city_name, date)
      : this.weatherApiService.getWeatherForecast(city.city_name, 6);

    request
      .pipe(
        catchError(error => {
          console.error('Error cargando datos del clima:', error);
          this.errorMessage = 'Error al cargar los datos del clima. Intenta nuevamente.';
          this.isLoading = false;
          return of(null);
        })
      )
      .subscribe({
        next: (data) => {
          if (data) {
            this.weatherData = data;
            this.weatherData.location.name = city.city_name;
            this.weatherData.location.country = city.country;
            this.cacheService.set(cityKey, data);
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error:', error);
          this.errorMessage = 'Error al cargar los datos del clima. Intenta nuevamente.';
          this.isLoading = false;
        }
      });
  }

  private generateCacheKey(city: City, date?: string): string {
    return date 
      ? `${city.city_name}_${city.latitude}_${city.longitude}_${date}`
      : `${city.city_name}_${city.latitude}_${city.longitude}`;
  }

  toggleHistoricalSearch(): void {
    this.showHistoricalSearch = !this.showHistoricalSearch;
    if (!this.showHistoricalSearch) {
      this.historicalDate = null;
      if (this.selectedCity) {
        this.loadWeatherData(this.selectedCity);
      }
    }
  }

  onHistoricalDateChange(event: any): void {
    this.historicalDate = event.value;
    if (event.value && this.selectedCity) {
      const selectedDate = event.value;
      const dateString = selectedDate instanceof Date 
        ? selectedDate.toISOString().split('T')[0]
        : new Date(selectedDate).toISOString().split('T')[0];
      this.loadWeatherData(this.selectedCity, dateString);
    }
  }

  resetSearch(): void {
    this.searchControl.setValue('');
    this.selectedCity = null;
    this.weatherData = null;
    this.filteredCities = [];
    this.historicalDate = null;
    this.showHistoricalSearch = false;
    this.errorMessage = null;
  }

  getDayName(dateString: string): string {
    return DateUtils.getDayName(dateString);
  }

  formatDate(dateString: string): string {
    return DateUtils.formatDate(dateString);
  }

  getWeatherIcon(iconUrl: string): string {
    return iconUrl || 'assets/default-weather-icon.png';
  }
}

