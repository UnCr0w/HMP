import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaction, Transaksi } from '../services/transaction';
import { AnimationController } from '@ionic/angular';

@Component({
  selector: 'app-riwayat',
  templateUrl: './riwayat.page.html',
  styleUrls: ['./riwayat.page.scss'],
  standalone: false,
})
export class RiwayatPage implements OnInit {
  riwayat: Transaksi[] = [];
  allDates: string[] = [];
  currentDate = new Date();
  loading: boolean = false;
  pesanApi: string = "";


  constructor(private transactionService: Transaction, private animationCtrl: AnimationController, private cdr: ChangeDetectorRef) { }

  ionViewWillEnter() {
    this.loadRiwayat();
  }

  loadRiwayat() {
    this.loading = true;
    this.pesanApi = "";
    this.transactionService.transactionList()
      .subscribe({
        next: (data) => {
          this.riwayat = data;
          this.allDates =
            this.transactionService.getDatesApi(
              this.riwayat
            );
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.log("Error riwayat:", err);
          this.pesanApi =
            "Gagal mengambil riwayat transaksi. " +
            "Periksa koneksi internet atau server.";
          this.loading = false;
          this.cdr.markForCheck();
        }
      });
  }


  ngOnInit() {
  }
  
  ionViewDidEnter() {
    setTimeout(() => {
      this.easeUp();
    }, 50);
  }

  easeUp() {
    const listElement = document.querySelector('#riwayat-list') as HTMLElement;

    if (listElement) {
      const animation = this.animationCtrl
        .create()
        .addElement(listElement)
        .duration(600)
        .iterations(1)
        .keyframes([
          { offset: 0, opacity: '0' },
          { offset: 0.2, opacity: '0.2' },
          { offset: 0.4, opacity: '0.4' },
          { offset: 0.6, opacity: '0.6' },
          { offset: 0.8, opacity: '0.8' },
          { offset: 1, opacity: '1' },
        ]);
      animation.play();
    }
  }

  filter(date: string): Transaksi[] {
    return this.transactionService.filterRiwayatApi(this.riwayat, date);
  }

  formatToInd(date: string): string {
    return this.transactionService.dateFormatInd(
      new Date(date + "T00:00:00")
    );
  }
}
