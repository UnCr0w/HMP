import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { Product } from '../services/product';
import { AnimationController } from '@ionic/angular';
import { Cart } from '../services/cart';
import { Dexieservice } from '../services/dexieservice';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit {

  loading: boolean = false;
  pesanApi: string = "";
  products: any[] = [];
  arr_kategori: string[] = []
  keyword: string = "";
  kategori: string = "Semua";
  qty: number[] = [];
  public temp_product: any[] = [];

  openedKeranjang: boolean = false;
  openedAddProduct: boolean = false;
  problemQty: boolean = false;

  pesanCache: string = "";
  sinkronUlang: boolean = false;

  haveConnection: boolean = navigator.onLine;


  constructor(private productService: Product, private animationCtrl: AnimationController,
    public cartService: Cart, private cdr: ChangeDetectorRef, private dex: Dexieservice) { }

  ngOnInit() {
    this.arr_kategori = ["Semua"];
    this.arr_kategori = this.arr_kategori.concat(
      this.productService.arr_kategori
    );

  }

  ionViewWillEnter() {
    this.loadProducts();
  }

  loadProducts() {
    if (this.loading) {
      this.sinkronUlang = true;
      return;
    }
    this.loading = true;
    this.pesanApi = "";
    this.pesanCache = "";
    this.productService.productList().subscribe({
      next: async (data) => {
        this.productService.products = data;
        this.products = data;
        this.updateQty();
        //sv ke IndexedDB
        try {
          await this.dex.simpanProduk(data);
        } catch (error) {
          console.log(error);
          this.pesanCache = "Produk berhasil dimuat, tetapi cache gagal disimpan.";
        }
        this.selesaiLoad();
      },
      error: async (err) => {
        console.log(err);
        //api ggal = ambil data dr indexed
        try {
          const dataCache = await this.dex.getProduk();
          if (dataCache !== null) {
            this.productService.products = dataCache;
            this.products = dataCache;
            this.updateQty();
            this.pesanCache = "Koneksi ke server gagal. Menampilkan daftar produk terakhir.";
          } else {
            this.pesanApi = "Gagal memuat produk. Data offline belum tersedia.";
          }
        } catch (error) {
          console.log(error);
          this.pesanApi = "Gagal mengambil produk dari IndexedDB.";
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
      this.loadProducts();
    }
  }

  @HostListener('window:online')
  onOnline() {
    console.log("Internet kembali tersedia.");
    this.haveConnection = true;
    this.loadProducts();
  }

  @HostListener('window:offline')
  onOffline() {
    console.log("Internet terputus.");
    this.haveConnection = false;
    this.loadProducts();
  }

  ionViewDidEnter() {
    this.easeUp();
  }

  badge(type: string): string {
    return this.productService.setBadge(type);
  }

  filter(): any[] {
    return this.productService.filterProduct(this.keyword, this.kategori);
  }

  easeUp() {
    const contentEleement = document.querySelector('#card-container') as HTMLElement;
    const animation = this.animationCtrl
      .create()
      .addElement(contentEleement)
      .duration(500) // Animation duration in milliseconds
      .iterations(1) // do animation 3 times
      .keyframes([
        { offset: 0, transform: 'translate(20px, 0px)' },
        { offset: 0.25, transform: 'translate(0px, 0px)' },
        { offset: 0.5, transform: 'translate(10px, 0px)' },
        { offset: 0.75, transform: 'translate(0px, 0px)' },
      ]);
    animation.play();

  }

  routerDetail(product: any): string {
    if (this.cartService.getTotalItem() == 0) {
      return "detailproduk/" + product.id;
    }
    return "/produk";
  }

  routerKeranjang() {
    for (let i = 1; i <= this.qty.length; i++) {
      if (this.qty[i] > this.products[i] || this.qty[i] < 0) {
        this.problemQty = true;
      }
    }
    if (this.problemQty) {
      alert("Terdapat jumlah produk yang tidak valid. Jumlah produk akan disesuaikan.");
      return "/produk";
    } else {
      return "keranjang";
    }
  }

  checkQty() {
    for (let i = 0; i < this.products.length; i++) {
      if (this.qty[this.products[i].id] == null) {
        this.qty[this.products[i].id] = 1;
      }
    }
  }

  establishQty() {
    for (let i = 0; i < this.products.length; i++) {
      this.qty[this.products[i].id] = 0;
    }
  }

  valid(product: any) {
    let beli = Number(this.qty[product.id]);
    return product.stok > 0 && beli >= 1 && beli <= product.stok
  }

  addToCart(product: any) {
    if (this.qty[product.id] == 0) {
      this.qty[product.id] = 1
    }
    if (this.qty[product.id] > product.stok) {
      this.cartService.addToCart(product, Number(product.stok))
    } else if (this.qty[product.id] < 0) {
      this.cartService.addToCart(product, Number(0))
    } else {
      this.cartService.addToCart(product, Number(this.qty[product.id]))
    }
  }

  addQty(product: any) {
    if (this.qty[product.id] + 1 <= product.stok) {
      this.qty[product.id]++;
      this.cartService.addToCart(product, Number(this.qty[product.id]))
    }
  }

  removeQty(product: any) {
    if (this.qty[product.id] - 1 >= 0) {
      this.qty[product.id]--;
      this.cartService.addToCart(product, Number(this.qty[product.id]))
    }
  }

  totalItem(): number {
    if (this.openedKeranjang) {
      this.updateQty();
      this.problemQty = false;
      this.openedKeranjang = false;
    } else if (this.openedAddProduct) {
      this.establishQty();
      this.openedAddProduct = false;
    }
    return this.cartService.getTotalItem();
  }

  updateQty() {
    for (let i = 0; i < this.products.length; i++) {
      this.qty[this.products[i].id] = this.cartService.updateQtyOnPage(this.products[i].id);
    }
  }
}
