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
  loading: boolean = false;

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
    if (this.loading) {
      return;
    }
    //cek input
    if (this.new_nama.trim() == "") {
      alert("Nama tidak boleh kosong.");
      return;
    }
    if (this.new_hargaBeli == null || this.new_hargaJual == null || this.new_stok == null
    ) {
      alert("Angka yang dimasukkan tidak valid.");
      return;
    }
    const hargaBeli = Number(this.new_hargaBeli);
    const hargaJual = Number(this.new_hargaJual);
    const stok = Number(this.new_stok);

    if (!Number.isInteger(hargaBeli) || !Number.isInteger(hargaJual) || !Number.isInteger(stok)) {
      alert("Harga dan stok harus berupa bilangan bulat.");
      return;
    }
    if (hargaBeli < 0) {
      alert("Harga Beli tidak boleh negatif.");
      return;
    }
    if (hargaJual < 0) {
      alert("Harga Jual tidak boleh negatif.");
      return;
    }
    if (stok < 0) {
      alert("Stok tidak boleh negatif.");
      return;
    }
    if (this.new_kategori == "") {
      alert("Kategori tidak boleh kosong.");
      return;
    }

    //post
    this.loading = true;
    this.productService.addProduct(this.new_nama.trim(), hargaBeli, hargaJual,
      stok, this.new_kategori, this.new_url || "")
      .subscribe({
        next: (response) => {
          this.loading = false;
          this.cdr.markForCheck();
          if (response.result === "success") {
            alert("Produk berhasil ditambahkan.");
            this.resetForm();
            this.routerProduk();
          } else {
            alert(response.message || "Gagal menambahkan produk.");
          }
        },

        error: (err) => {

          this.loading = false;
          this.cdr.markForCheck();

          console.log(err);
          alert(err.error?.message || "Gagal menambahkan produk.");

        }
      });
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