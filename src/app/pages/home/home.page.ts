import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface TelemetryResponse {
  elevation?: number;
  timezone?: string;
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    wind_speed_10m?: number;
    time?: string;
  };
  current_weather?: {
    temperature?: number;
    windspeed?: number;
    time?: string;
  };
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements OnInit {
  private authService = inject(AuthService);
  private http = inject(HttpClient);
  private router = inject(Router);

  locationName = 'Cuenca, Ecuador';
  latitude: number | null = -2.9001;
  longitude: number | null = -79.0059;

  loading = false;
  coordError = '';
  telemetry: TelemetryResponse | null = null;

  ngOnInit(): void {
    this.consultarTelemetria();
  }

  seleccionarUbicacion(nombre: string, lat: number, lon: number): void {
    this.locationName = nombre;
    this.latitude = lat;
    this.longitude = lon;
    this.consultarTelemetria();
  }

  onLatChange(raw: unknown): void {
    const val = String(raw ?? '').trim();
    this.latitude = val === '' ? null : Number(val);
  }

  onLonChange(raw: unknown): void {
    const val = String(raw ?? '').trim();
    this.longitude = val === '' ? null : Number(val);
  }

  private validarCoordenadas(lat: number | null, lon: number | null): string | null {
    if (lat === null || lon === null || Number.isNaN(lat) || Number.isNaN(lon)) {
      return 'Debes ingresar valores numéricos de latitud y longitud.';
    }
    if (lat < -90 || lat > 90) {
      return 'La latitud debe estar entre -90 y 90 grados.';
    }
    if (lon < -180 || lon > 180) {
      return 'La longitud debe estar entre -180 y 180 grados.';
    }
    return null;
  }

  consultarTelemetria(): void {
    this.coordError = '';

    const error = this.validarCoordenadas(this.latitude, this.longitude);
    if (error) {
      this.coordError = error;
      return;
    }

    this.loading = true;
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${this.latitude}&longitude=${this.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
      `&current_weather=true&timezone=auto`;

    this.http.get<TelemetryResponse>(url).subscribe({
      next: (res) => {
        this.telemetry = res;
        this.loading = false;
      },
      error: () => {
        this.coordError = 'No se pudo obtener la telemetría desde Open-Meteo.';
        this.loading = false;
      }
    });
  }

  get temperatura(): number | string {
    return (
      this.telemetry?.current?.temperature_2m ??
      this.telemetry?.current_weather?.temperature ??
      '--'
    );
  }

  get humedad(): number | string {
    return this.telemetry?.current?.relative_humidity_2m ?? '--';
  }

  get viento(): number | string {
    return (
      this.telemetry?.current?.wind_speed_10m ??
      this.telemetry?.current_weather?.windspeed ??
      '--'
    );
  }

  get ultimaLectura(): string {
    return (
      this.telemetry?.current?.time ??
      this.telemetry?.current_weather?.time ??
      '--'
    );
  }

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}