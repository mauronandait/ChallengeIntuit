export interface City {
  city_name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CitySearchResponse {
  data: City[];
}

