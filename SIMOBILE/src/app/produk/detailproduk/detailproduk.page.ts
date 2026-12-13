import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, Produk, } from '../../services/product';
import { ProdukPage } from '../produk.page';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-detailproduk',
  templateUrl: './detailproduk.page.html',
  styleUrls: ['./detailproduk.page.scss'],
  standalone: false,
})
export class DetailprodukPage implements OnInit {
  id: number = 0;
  produk: Produk | null = null;
  new_nama: string = "";
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;
  new_kategori: string = "";
  new_url: string = "";
  arr_kategori: string[] = [];

  pesanApi: string = "";
  isEditting: boolean = false;
  loading: boolean = false;
  saving: boolean = false;
  deleting: boolean = false;

  constructor(private route: ActivatedRoute, private productService: Product, private cdr: ChangeDetectorRef,
    private router: Router, public cartService: Cart
  ) { }

  ngOnInit() {
    this.arr_kategori =
      this.productService.arr_kategori;
    this.route.params.subscribe(params => {
      this.id = Number(params['id']);
      this.loadDetail();
    })
  }

  loadDetail() {
    this.loading = true;
    this.pesanApi = "";
    this.produk = null;
    this.isEditting = false;
    this.productService.productDetail(this.id)
      .subscribe({
        next: (data) => {
          this.produk = data;
          this.setProperties(data);
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.log("Error detail produk:", err);
          if (err.status == 404) {
            this.pesanApi =
              "Produk tidak ditemukan.";
          } else {
            this.pesanApi =
              "Gagal mengambil detail produk. " +
              "Periksa koneksi internet atau server.";
          }
          this.loading = false;
          this.cdr.markForCheck();
        }
      });

  }

  setProperties(data: Produk) {
    this.new_nama = data.nama;
    this.new_hargaBeli = data.hargaBeli;
    this.new_hargaJual = data.hargaJual;
    this.new_stok = data.stok;
    this.new_kategori = data.kategori;
    this.new_url = data.url;
  }

  badge(type: string): string {
    return this.productService.setBadge(type);
  }

  startEdit() {
    if (this.produk != null) {
      this.setProperties(this.produk);
      this.isEditting = true;
    }
  }

  cancelEdit() {
    if (this.saving) {
      return;
    }
    if (this.produk != null) {
      this.setProperties(this.produk);
    }
    this.isEditting = false;
  }

  editProduk() {
    if (this.saving || this.produk == null) {
      return;
    }

    if (!this.new_nama?.trim()) {
      alert("Nama tidak boleh kosong.");
      return;
    }
    if (
      this.new_hargaBeli == null || this.new_hargaJual == null || this.new_stok == null) {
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
    if (!this.new_kategori) {
      alert("Kategori tidak boleh kosong.");
      return;
    }

    this.saving = true;
    this.productService.updateProduct(
      this.id,
      this.new_nama.trim(),
      hargaBeli,
      hargaJual,
      stok,
      this.new_kategori,
      this.new_url || ""
    ).subscribe({
      next: (response) => {
        this.saving = false;
        this.cdr.markForCheck();
        if (response.result === "success") {
          alert("Produk berhasil diperbarui.");
          this.isEditting = false;
          this.loadDetail();
        } else {
          alert(response.message || "Gagal memperbarui produk.");
        }
      },
      error: (err) => {
        this.saving = false;
        this.cdr.markForCheck();
        console.log(err);
        alert(err.error?.message || "Gagal memperbarui produk.");
      }
    });
  }

  confirmDelete() {
    if (this.produk == null || this.loading || this.saving || this.deleting || this.isEditting) {
      return;
    }
    if (this.cartService.updateQtyOnPage(this.id) > 0) {
      alert("Produk masih berada di keranjang. Keluarkan produk terlebih dahulu.");
      return;
    }
    if (confirm("Apakah kamu yakin ingin menghapus produk ini?")) {
      this.deleteProduk(this.id);
    }
  }

  deleteProduk(id: number) {
    if (this.deleting || this.saving || this.produk == null || id !== this.id
    ) {
      return;
    }

    if (this.cartService.updateQtyOnPage(id) > 0) {
      alert("Produk masih berada di keranjang. Keluarkan produk terlebih dahulu.");
      return;
    }
    this.deleting = true;
    this.productService.deleteProduct(id)
      .subscribe({
        next: (response) => {
          this.deleting = false;
          this.cdr.markForCheck();
          if (response.result === "success") {
            alert("Produk berhasil dihapus.");
            this.router.navigate(['/produk']);
          } else {
            alert(response.message || "Gagal menghapus produk.");
          }
        },
        error: (err) => {
          this.deleting = false;
          this.cdr.markForCheck();
          console.log(err);
          alert(err.error?.message || "Gagal menghapus produk.");
        }
      });
  }
}
