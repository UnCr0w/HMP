import { Component, AfterViewInit } from '@angular/core';
import { HostListener } from '@angular/core';
import * as L from 'leaflet';

interface CabangToko {
  nama: string;
  alamat: string;
  jamOperasional: string;
  lat: number;
  lon: number;
}

@Component({
  selector: 'app-cabang',
  templateUrl: './cabang.page.html',
  styleUrls: ['./cabang.page.scss'],
  standalone: false
})
export class CabangPage implements AfterViewInit {
  map: any;

  daftarCabang: CabangToko[] = [
    {
      nama: 'Toko Bu Marni - Pusat Tenggilis',
      alamat: 'Jl. Raya Tenggilis Mejoyo No. 45, Surabaya',
      jamOperasional: '07:00 - 21:00 WIB',
      lat: -7.3204,
      lon: 112.7681
    },
    {
      nama: 'Toko Bu Marni - Cabang Rungkut',
      alamat: 'Jl. Rungkut Madya No. 112, Surabaya',
      jamOperasional: '08:00 - 22:00 WIB',
      lat: -7.3315,
      lon: 112.7892
    },
    {
      nama: 'Toko Bu Marni - Cabang Gayungan',
      alamat: 'Jl. Gayungsari Barat No. 28, Surabaya',
      jamOperasional: '07:30 - 21:30 WIB',
      lat: -7.3342,
      lon: 112.7285
    }
  ];

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeMap();
    }, 300);
  }

  initializeMap() {
    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    const pusat = this.daftarCabang[0];
    this.map = L.map('map').setView([pusat.lat, pusat.lon], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(this.map);

    const markerIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34]
    });

    this.daftarCabang.forEach((cabang) => {
      const marker = L.marker([cabang.lat, cabang.lon], { icon: markerIcon }).addTo(this.map);
      marker.bindPopup(`
        <b>${cabang.nama}</b><br>
        Alamat: ${cabang.alamat}<br>
        Jam Operasional: ${cabang.jamOperasional}
      `);
    });
  }

  fokusCabang(cabang: CabangToko) {
    if (this.map) {
      this.map.flyTo([cabang.lat, cabang.lon], 15);
    }
  }

  haveConnection: boolean = navigator.onLine;

  @HostListener('window:online')
  onOnline() {
    this.haveConnection = true;
  }

  @HostListener('window:offline')
  onOffline() {
    this.haveConnection = false;
  }

}