import { Component, OnInit } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage implements OnInit {
  namaToko: string = "Toko Makmur Jaya";
  namaPemilik: string = "Bu Marni";
  alamatToko: string = "Jln Tukad Pakerisan no 12"
  isEditting: boolean = false;

  haveConnection: boolean = navigator.onLine;
  constructor() {

  }

  @HostListener('window:online')
  onOnline() {    
    this.haveConnection = true;
  }

  @HostListener('window:offline')
  onOffline() {
    this.haveConnection = false;
  }

  ngOnInit() {
  }

}
