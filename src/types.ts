export type Place = {
    id: string;
    name: string;
    country: string;
    admin1?: string;
    latitude: number;
    longitude: number;
};

export type CurrentWeather = {
    temperature: number;
    feelsLike: number;
    humidity: number;
    wind: number;
    isDay: boolean;
    code: number; // WMO weather_code
    precipitation: number;
}

export type HourPoint = {
    timeISO: string;
    temp: number;
    code: number;
    pop: number; // precipitation probability
}

export type DayPoint = {
    dateISO: string;
    code: number;
    tMax: number;
    tMin: number;
    precipSum: number;
}

export type Forecast = {
    current: CurrentWeather;
    hourly: HourPoint[];
    daily: DayPoint[];
}