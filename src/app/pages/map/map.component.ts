import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent implements AfterViewInit, OnDestroy {
  searchQuery: string = '';
  isSearching: boolean = false;
  errorMessage: string = '';

  private map?: L.Map;
  private marker?: L.Marker;

  constructor() {
    // Fix default marker icons not showing up due to Angular build path resolutions
    const iconDefault = L.icon({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;
  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      // Delay initialization slightly to ensure element layout has stabilized
      setTimeout(() => this.initMap(), 100);
    }
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap(): void {
    const defaultLat = 20.5937; // Center of India
    const defaultLon = 78.9629;

    this.map = L.map('map', {
      center: [defaultLat, defaultLon],
      zoom: 5,
      zoomControl: true
    });

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    tiles.addTo(this.map);
  }

  async searchLocation() {
    if (!this.searchQuery.trim()) return;
    this.isSearching = true;
    this.errorMessage = '';

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(this.searchQuery)}`
      );
      const data = await response.json();

      if (data && data.length > 0) {
        const result = data[0];
        const lat = parseFloat(result.lat);
        const lon = parseFloat(result.lon);
        const displayName = result.display_name;

        this.updateMapPosition(lat, lon, displayName);
      } else {
        this.errorMessage = 'Location not found. Please check spelling or try a different address.';
      }
    } catch (error) {
      console.error('Error searching location:', error);
      this.errorMessage = 'Failed to perform search. Please check your internet connection and try again.';
    } finally {
      this.isSearching = false;
    }
  }

  getCurrentLocation() {
    if (typeof window !== 'undefined' && navigator.geolocation) {
      this.isSearching = true;
      this.errorMessage = '';
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          this.updateMapPosition(lat, lon, 'Your Current Location');
          this.isSearching = false;
        },
        (error) => {
          console.error('Error getting location:', error);
          this.errorMessage = 'Could not access your location. Please check browser permissions.';
          this.isSearching = false;
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      this.errorMessage = 'Geolocation is not supported by your browser.';
    }
  }

  clearSearch() {
    this.errorMessage = '';
  }

  private updateMapPosition(lat: number, lon: number, label: string) {
    if (!this.map) return;

    this.map.setView([lat, lon], 14);

    if (this.marker) {
      this.marker.setLatLng([lat, lon]);
    } else {
      this.marker = L.marker([lat, lon]).addTo(this.map);
    }

    this.marker.bindPopup(`<b>${label}</b>`).openPopup();
  }
}
