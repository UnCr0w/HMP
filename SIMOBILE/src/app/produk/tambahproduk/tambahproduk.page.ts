import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../services/product';

@Component({
  selector: 'app-tambahproduk',
  templateUrl: './tambahproduk.page.html',
  styleUrls: ['./tambahproduk.page.scss'],
  standalone: false,
})
export class TambahprodukPage implements OnInit {

  new_nama: string = "";
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;
  new_kategori: string = "";
  new_url: string = "";
  arr_kategori: string[] = [];
  public alertButtons = ['OK'];
  pesan: string = "";
  loading: boolean = false;
  isAlertOpen: boolean = false;
  berhasil: boolean = false;

  constructor(
    private router: Router, private productService: Product, private cdr: ChangeDetectorRef
  ) { }


  ngOnInit() {
    this.arr_kategori = this.productService.arr_kategori;
  }


  badge(type: string): string {
    return this.productService.setBadge(type);
  }


  addProduk() {
    if (this.loading || this.isAlertOpen) {
      return;
    }
    this.berhasil = false;
    // Validasi input
    if (this.new_nama.trim() == "") {
      this.showAlert("Nama tidak boleh kosong." );
      return;
    }
    if (
      this.new_hargaBeli == null ||
      this.new_hargaJual == null ||
      this.new_stok == null
    ) {
      this.showAlert("Angka yang dimasukkan tidak valid.");
      return;
    }
    const hargaBeli = Number(this.new_hargaBeli);
    const hargaJual = Number(this.new_hargaJual);
    const stok = Number(this.new_stok);

    if (!Number.isInteger(hargaBeli) || !Number.isInteger(hargaJual) || !Number.isInteger(stok)) {
      this.showAlert( "Harga dan stok harus berupa bilangan bulat.");
      return;
    }
    if (hargaBeli < 0) {
      this.showAlert("Harga Beli tidak boleh negatif.");
      return;
    }
    if (hargaJual < 0) {
      this.showAlert( "Harga Jual tidak boleh negatif.");
      return;
    }
    if (stok < 0) {
      this.showAlert("Stok tidak boleh negatif.");
      return;
    }
    if (this.new_kategori == "") {
      this.showAlert("Kategori tidak boleh kosong.");
      return;
    }

    // Pengiriman data ke API
    this.loading = true;
    this.productService.addProduct(this.new_nama.trim(),hargaBeli,hargaJual,
      stok, this.new_kategori, this.new_url || "")
      .subscribe({
      next: (response) => {
        this.loading = false;
        if (response.result === "success") {
          this.berhasil = true;
          this.showAlert("Produk berhasil ditambahkan.");
        } else {
          this.showAlert(response.message ||"Gagal menambahkan produk.");
        }
      },
      error: (err) => {
        console.log("Error tambah produk:", err);
        this.loading = false;
        this.showAlert(err.error?.message || "Gagal menghubungi server. Periksa koneksi internet.");
      }
    });
  }

  showAlert(message: string) {
    this.pesan = message;
    this.isAlertOpen = true;
    this.cdr.markForCheck();
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    if (this.berhasil) {
      this.resetForm();
      this.berhasil = false;
      this.routerProduk();
    }
    this.cdr.markForCheck();
  }

  resetForm() {
    this.new_nama = "";
    this.new_hargaBeli = 0;
    this.new_hargaJual = 0;
    this.new_stok = 0;
    this.new_kategori = "";
    this.new_url = "";
  }

  routerProduk() {
    this.router.navigate(['/produk']);
  }

}