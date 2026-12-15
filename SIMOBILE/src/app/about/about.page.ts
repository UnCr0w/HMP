import { Component, OnInit } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: false,
})
export class AboutPage implements OnInit {
  haveConnection: boolean = navigator.onLine;

  constructor() { }

  ngOnInit() {
  }

  @HostListener('window:online')
  onOnline() {    
    this.haveConnection = true;
  }

  @HostListener('window:offline')
  onOffline() {
    this.haveConnection = false;
  }

}
