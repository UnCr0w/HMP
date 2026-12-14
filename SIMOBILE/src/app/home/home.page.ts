import { Component, ChangeDetectorRef } from '@angular/core';
import { Product, Produk } from '../services/product';
import { Transaction, Transaksi, ItemTransaksi } from '../services/transaction';
import { Dexieservice } from '../services/dexieservice';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  constructor(
    private product: Product,
    private transaction: Transaction,
    private cdr: ChangeDetectorRef,
    private dex: Dexieservice
  ) { }

  isDarkMode: boolean = localStorage.getItem('darkMode') === 'true';
  products: Produk[] = [];
  transactionHistory: Transaksi[] = [];
  todayTransaction: Transaksi[] = [];
  topItems: ItemTransaksi[] = [];
  todayDate = new Date();
  loadingProduk: boolean = false;
  loadingTransaksi: boolean = false;
  pesanProduk: string = "";
  pesanTransaksi: string = "";

  pesanCacheProduk: string = "";
  pesanCacheTransaksi: string = "";
  sinkronUlang: boolean = false;

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    if (this.loadingProduk || this.loadingTransaksi) {
      this.sinkronUlang = true;
      return;
    }
    this.todayDate = new Date();
    this.loadProducts();
    this.loadTransactions();
  }

  loadProducts() {
    this.loadingProduk = true;
    this.pesanProduk = "";
    this.pesanCacheProduk = "";
    this.product.productList().subscribe({
      next: async (data) => {
        this.products = data;
        try {
          await this.dex.simpanProduk(data);
        } catch (error) {
          console.log(error);
          this.pesanCacheProduk = "Cache produk gagal disimpan.";
        }
        this.loadingProduk = false;
        this.selesaiLoadDashboard();
      },
      error: async (err) => {
        console.log(err);
        try {
          const dataCache = await this.dex.getProduk();
          if (dataCache !== null) {
            this.products = dataCache;
            this.pesanCacheProduk = "Koneksi terputus. Menampilkan data produk terakhir.";
          } else {
            this.pesanProduk = "Gagal mengambil data produk. Cache belum tersedia.";
          }
        } catch (error) {
          console.log(error);
          this.pesanProduk = "Gagal mengambil cache produk.";
        }
        this.loadingProduk = false;
        this.selesaiLoadDashboard();
      }
    });
  }

  loadTransactions() {
    this.loadingTransaksi = true;
    this.pesanTransaksi = "";
    this.pesanCacheTransaksi = "";
    this.transaction.transactionList().subscribe({
      next: async (data) => {
        this.transactionHistory = data;
        this.todayTransaction = this.transaction.getTodayTransaction(
          this.transactionHistory,
          this.todayDate
        );
        this.topItems = this.transaction.getTopProducts(
          this.transactionHistory
        );
        try {
          await this.dex.simpanTransaksi(data);
        } catch (error) {
          console.log(error);
          this.pesanCacheTransaksi = "Cache transaksi gagal disimpan.";
        }
        this.loadingTransaksi = false;
        this.selesaiLoadDashboard();
      },
      error: async (err) => {
        console.log(err);
        try {
          const dataCache = await this.dex.getTransaksi();
          if (dataCache !== null) {
            this.transactionHistory = dataCache;
            this.todayTransaction = this.transaction.getTodayTransaction(
              this.transactionHistory,
              this.todayDate
            );
            this.topItems = this.transaction.getTopProducts(
              this.transactionHistory
            );
            this.pesanCacheTransaksi = "Koneksi terputus. Menampilkan data transaksi terakhir.";
          } else {
            this.pesanTransaksi = "Gagal mengambil transaksi. Cache belum tersedia.";
          }
        } catch (error) {
          console.log(error);
          this.pesanTransaksi = "Gagal mengambil cache transaksi.";
        }
        this.loadingTransaksi = false;
        this.selesaiLoadDashboard();
      }
    });
  }

  selesaiLoadDashboard() {
    this.cdr.markForCheck();
    if (!this.loadingProduk && !this.loadingTransaksi && this.sinkronUlang) {
      this.sinkronUlang = false;
      this.loadData();
    }
  }

  @HostListener('window:online')
  onOnline() {
    this.loadData();
  }

  @HostListener('window:offline')
  onOffline() {
    this.loadData();
  }

  changeMode() {
    if (this.isDarkMode) {
      document.documentElement.classList.add('ion-palette-dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
    }
    localStorage.setItem('darkMode', this.isDarkMode.toString());
  }
}