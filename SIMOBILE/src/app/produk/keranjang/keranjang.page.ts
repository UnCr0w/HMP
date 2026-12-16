import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Cart } from '../../services/cart';
import { Transaction } from '../../services/transaction';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  pesan: string = '';
  alertButtons = [
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        this.routerProduk();
      },
    },
  ];
  animasiJalan: boolean = false;
  loading: boolean = false;

  haveConnection: boolean = navigator.onLine;

  constructor(
    public cartService: Cart,
    private transactionService: Transaction,
    private router: Router,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit() { }

  checkout() {
    if (
      this.loading ||
      this.animasiJalan ||
      this.cartService.buyItems.length == 0
    ) {
      return;
    }
    this.loading = true;
    this.transactionService
      .addTransaction(this.cartService.buyItems)
      .subscribe({
        next: (response) => {
          this.loading = false;
          this.cdr.markForCheck();
          if (response.result === 'success') {
            this.cartService.clearCart();
            alert('Transaksi berhasil dilakukan.');
            this.router.navigate(['/produk']);
          } else {
            alert(response.message || 'Gagal menyimpan transaksi.');
          }
        },
        error: (err) => {
          this.loading = false;
          this.cdr.markForCheck();
          console.log(err);
          alert(
            err.error?.message ||
            'Gagal melakukan transaksi. Periksa riwayat sebelum checkout ulang.',
          );
        },
      });
  }

  hapus(id: number) {
    if (this.animasiJalan || this.loading) {
      return;
    }
    const elemen = document.querySelector('#item-' + id) as HTMLElement;
    const tinggi = elemen.offsetHeight;
    const animation = this.animationCtrl
      .create()
      .addElement(elemen)
      .duration(500)
      .easing('ease-in-out')
      .keyframes([
        {
          offset: 0,
          transform: 'translateX(0)',
          opacity: 1,
          height: tinggi + 'px',
          minHeight: tinggi + 'px',
        },
        {
          offset: 0.6,
          transform: 'translateX(-100%)',
          opacity: 0,
          height: tinggi + 'px',
          minHeight: tinggi + 'px',
        },
        {
          offset: 1,
          transform: 'translateX(-100%)',
          opacity: 0,
          height: '0px',
          minHeight: '0px',
        },
      ]);

    animation.onFinish(() => {
      this.cartService.deleteItem(id);
      this.animasiJalan = false;
      this.cdr.markForCheck();
    });

    animation.play();
  }

  routerProduk() {
    this.router.navigate(['/produk']);
  }

  @HostListener('window:online')
  onOnline() {
    this.haveConnection = true;
  }

  @HostListener('window:offline')
  onOffline() {
    this.haveConnection = false;
  }
}
