import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaction, Transaksi } from '../services/transaction';
import { AnimationController } from '@ionic/angular';
import { Dexieservice } from '../services/dexieservice';
import { HostListener } from '@angular/core';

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

  pesanCache: string = "";
  sinkronUlang: boolean = false;


  constructor(private transactionService: Transaction, private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef, private dex: Dexieservice) { }

  ionViewWillEnter() {
    this.loadRiwayat();
  }

  loadRiwayat() {
    if (this.loading) {
      this.sinkronUlang = true;
      return;
    }
    this.loading = true;
    this.pesanApi = "";
    this.pesanCache = "";
    this.transactionService.transactionList().subscribe({
      next: async (data) => {
        this.riwayat = data;
        this.allDates = this.transactionService.getDatesApi(this.riwayat);
        try {
          await this.dex.simpanTransaksi(data);
        } catch (error) {
          console.log(error);
          this.pesanCache = "Cache transaksi gagal disimpan.";
        }
        this.selesaiLoad();
      },
      error: async (err) => {
        console.log(err);
        try {
          const dataCache = await this.dex.getTransaksi();
          if (dataCache !== null) {
            this.riwayat = dataCache;
            this.allDates = this.transactionService.getDatesApi(this.riwayat);
            this.pesanCache = "Koneksi terputus. Menampilkan riwayat transaksi terakhir.";
          } else {
            this.pesanApi = "Gagal mengambil riwayat. Cache belum tersedia.";
          }
        } catch (error) {
          console.log(error);
          this.pesanApi = "Gagal mengambil cache riwayat transaksi.";
        }
        this.selesaiLoad();
      }
    });
  }

  selesaiLoad() {
    this.loading = false;
    this.cdr.markForCheck();
    if (this.sinkronUlang) {
      this.sinkronUlang = false;
      this.loadRiwayat();
    }
  }

  @HostListener('window:online')
  onOnline() {
    this.loadRiwayat();
  }

  @HostListener('window:offline')
  onOffline() {
    this.loadRiwayat();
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
