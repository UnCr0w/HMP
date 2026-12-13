import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../services/product';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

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

  base64: string = "";
  imageType: string = "URL";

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
    if (this.imageType == 'Camera' && !this.base64) {
      alert("Silakan ambil foto terlebih dahulu.");
      return;
    }
    const nama = this.new_nama.trim();
    const kategori = this.new_kategori;
    this.loading = true;
    if (this.imageType == 'Camera') {
      this.productService.uploadImage(nama, this.base64).subscribe({
        next: (response) => {
          if (response.result === "success" && response.url) {
            this.simpanProduk(nama, hargaBeli, hargaJual, stok, kategori, response.url
            );
          } else {
            this.loading = false;
            this.cdr.markForCheck();
            alert(response.message || "Gagal meng-upload foto.");
          }
        },
        error: (err) => {
          this.loading = false;
          this.cdr.markForCheck();
          console.log(err);
          alert(err.error?.message || "Gagal meng-upload foto.");
        }
      });
    } else {
      this.simpanProduk(nama, hargaBeli, hargaJual, stok, kategori, this.new_url || "");
    }
  }

  simpanProduk(
    nama: string,
    hargaBeli: number,
    hargaJual: number,
    stok: number,
    kategori: string,
    url: string
  ) {
    this.productService.addProduct(nama, hargaBeli, hargaJual, stok, kategori, url).subscribe({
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
    this.base64 = "";
    this.imageType = "URL";
  }

  routerProduk() {
    this.router.navigate(['/produk']);
  }

  async captureImage() {
    this.base64 = "";
    try {
      //cek akses
      const permission = await Camera.checkPermissions();
      console.log(permission.camera);
      if (permission.camera === 'denied') {
        alert("Izin kamera ditolak. Silakan aktifkan izin kamera.");
        return;
      }
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });
      if (!image.base64String) {
        alert("Foto tidak berhasil diambil.");
        return;
      }
      this.base64 = 'data:image/' + image.format + ';base64,' + image.base64String;

    } catch (error) {
      console.log(error);
      alert(
        "Gagal mengambil foto. Pastikan izin kamera diberikan dan kamera tersedia."
      );
    } finally {
      this.cdr.markForCheck();
    }
  }
}