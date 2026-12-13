import { Component, ChangeDetectorRef } from '@angular/core';
import { Product, Produk } from '../services/product';
import { Transaction, Transaksi, ItemTransaksi } from '../services/transaction';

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
    private cdr: ChangeDetectorRef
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

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    if (this.loadingProduk || this.loadingTransaksi) {
      return;
    }
    this.todayDate = new Date();
    this.loadProducts();
    this.loadTransactions();
  }

  loadProducts() {
    this.loadingProduk = true;
    this.pesanProduk = "";
    this.product.productList().subscribe({
      next: (data) => {
        this.products = data;
        this.loadingProduk = false;
        this.cdr.markForCheck();
      },

      error: (err) => {
        console.log("Error produk dashboard:", err);
        this.pesanProduk =
          "Gagal mengambil data produk.";
        this.loadingProduk = false;
        this.cdr.markForCheck();
      }
    });

  }

  loadTransactions() {
    this.loadingTransaksi = true;
    this.pesanTransaksi = "";
    this.transaction.transactionList().subscribe({
      next: (data) => {
        this.transactionHistory = data;
        this.todayTransaction =
          this.transaction.getTodayTransaction(
            this.transactionHistory,
            this.todayDate
          );

        this.topItems =
          this.transaction.getTopProducts(
            this.transactionHistory
          );
        this.loadingTransaksi = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.log("Error transaksi dashboard:", err);
        this.pesanTransaksi =
          "Gagal mengambil data transaksi.";
        this.loadingTransaksi = false;
        this.cdr.markForCheck();
      }
    });

  }

  changeMode() {
    if (this.isDarkMode) {
      document.documentElement.classList.add('ion-palette-dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
    }
    localStorage.setItem('darkMode',this.isDarkMode.toString());
  }
}