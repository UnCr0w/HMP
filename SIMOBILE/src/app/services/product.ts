import { Service, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Produk {
  id: number;
  nama: string;
  hargaBeli: number;
  hargaJual: number;
  stok: number;
  kategori: string;
  url: string;
}

export interface ResponseProduk {
  result: string;
  message?: string;
  id?: number;
}

export interface ResponseUpload {
  result: string;
  message?: string;
  url?: string;
}

@Service()
export class Product {

  products: Produk[] = [];
  temp_products: any[] = this.products;
  arr_kategori: string[] = ["Snack", "Makanan", "Minuman", "Bahan Pokok", "Kebutuhan Rumah"];
  private readonly http = inject(HttpClient);
  private apiUrl: string = "https://ubaya.fun/hybrid/160424021/";

  productList(): Observable<Produk[]> {
    return this.http.get<Produk[]>(
      this.apiUrl + "produk.php"
    );
  }

  productDetail(id: number): Observable<Produk> {
    return this.http.get<Produk>(
      this.apiUrl + "detail_produk.php?id=" + id
    );
  }

  updateProduct(
    n_id: number,
    n_nama: string,
    n_hargaBeli: number,
    n_hargaJual: number,
    n_stok: number,
    n_kategori: string,
    n_url: string
  ): Observable<ResponseProduk> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('id', n_id.toString());
    body.set('nama', n_nama);
    body.set('hargaBeli', n_hargaBeli.toString());
    body.set('hargaJual', n_hargaJual.toString());
    body.set('stok', n_stok.toString());
    body.set('kategori', n_kategori);
    body.set('url', n_url);
    const urlEncodedData = body.toString();
    return this.http.post<ResponseProduk>(this.apiUrl + "update_produk.php", urlEncodedData, { headers });
  }

  addProduct(
    n_nama: string,
    n_hargaBeli: number,
    n_hargaJual: number,
    n_stok: number,
    n_kategori: string,
    n_url: string
  ): Observable<ResponseProduk> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });
    const body = new URLSearchParams();
    body.set('nama', n_nama);
    body.set('hargaBeli', n_hargaBeli.toString());
    body.set('hargaJual', n_hargaJual.toString());
    body.set('stok', n_stok.toString());
    body.set('kategori', n_kategori);
    body.set('url', n_url);
    const urlEncodedData = body.toString();
    return this.http.post<ResponseProduk>(this.apiUrl + "tambah_produk.php", urlEncodedData,
      { headers });
  }

  deleteProduct(
    n_id: number
  ): Observable<ResponseProduk> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('id', n_id.toString());
    const urlEncodedData = body.toString();
    return this.http.post<ResponseProduk>(this.apiUrl + "delete_produk.php", urlEncodedData, { headers });
  }

  setBadge(type: string): string {
    if (type == "Snack") {
      return "warning";
    } else if (type == "Makanan") {
      return "danger";
    } else if (type == "Bahan Pokok") {
      return "tertiary";
    } else if (type == "Kebutuhan Rumah") {
      return "success"
    } else if (type == "Minuman") {
      return "primary";
    }
    return "";
  }

  filterProduct(keyword: string, category: string): any[] {
    this.temp_products = [];
    if (keyword.trim() == "" && category == "Semua") {
      this.temp_products = this.products;
    } else {
      for (let i = 0; i < this.products.length; i++) {
        if ((this.products[i].nama.toString().toLowerCase()).includes(keyword.trim().toLowerCase())) {
          if (category == "Semua" || category == this.products[i].kategori) {
            this.temp_products.push(this.products[i]);
          }
        }
      }
    }
    return this.temp_products;
  }

  uploadImage(p_name: string,p_base64: string): Observable<ResponseUpload> {
    const headers = new HttpHeaders({'Content-Type':'application/x-www-form-urlencoded'});
    const body = new URLSearchParams();
    body.set('name', p_name);
    body.set('base64', p_base64);
    const urlEncodedData = body.toString();
    return this.http.post<ResponseUpload>(this.apiUrl + "upload_image.php", urlEncodedData,{ headers });
  }
}
