import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, Produk, } from '../../services/product';
import { ProdukPage } from '../produk.page';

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
  public alertButtons = ['OK'];
  pesan: string = "";
  isEditting: boolean = false;
  loading: boolean = false;
  pesanApi: string = "";

  constructor(private route: ActivatedRoute, private productService: Product, private cdr: ChangeDetectorRef) { }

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

  editProduk() {
    if (this.new_nama == "") {
      this.pesan = "Nama tidak boleh kosong.";
    } else if (this.new_hargaBeli < 0 || this.new_hargaJual < 0 || this.new_stok < 0) {
      if (this.new_hargaBeli < 0)
        this.new_hargaBeli = this.produk?.hargaBeli ?? 0;
      if (this.new_hargaJual < 0)
        this.new_hargaJual = this.produk?.hargaJual ?? 0;
      if (this.new_stok < 0)
        this.new_stok = this.produk?.stok ?? 0;
      this.pesan = "Angka yang dimasukkan tidak valid.";
    } else if (this.new_stok == null || this.new_hargaBeli == null || this.new_hargaJual == null) {
      if (this.new_stok == null)
        this.new_stok = 0;
      if (this.new_hargaBeli == null)
        this.new_hargaBeli = 0;
      if (this.new_hargaJual == null)
        this.new_hargaJual = 0;
      this.pesan = "Angka yang dimasukkan tidak valid.";
    } else if (this.new_kategori == "") {
      this.pesan = "kategori tidak boleh kosong.";
    } else {
      this.productService.saveProduct(
        this.id,
        this.new_nama,
        this.new_hargaBeli,
        this.new_hargaJual,
        this.new_stok,
        this.new_kategori,
        this.new_url);

      this.pesan = "Perubahan berhasil disimpan."
      this.isEditting = false;
    }
  }
}
