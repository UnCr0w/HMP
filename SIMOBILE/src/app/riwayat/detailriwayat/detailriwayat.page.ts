import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Transaction, Transaksi } from '../../services/transaction';
import { Dexieservice } from '../../services/dexieservice';

@Component({
  selector: 'app-detailriwayat',
  templateUrl: './detailriwayat.page.html',
  styleUrls: ['./detailriwayat.page.scss'],
  standalone: false,
})
export class DetailriwayatPage implements OnInit {

  id: number = 0;
  transaksi: Transaksi | null = null;
  loading: boolean = false;
  pesanApi: string = "";
  riwayat: any[] = [];

  lstDay: string[] = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  lstMonth: string[] = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  pesanCache: string = "";

  constructor(private route: ActivatedRoute, private transactionService: Transaction,
    private cdr: ChangeDetectorRef, private dex: Dexieservice) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = Number(params['id']);
      this.loadDetail();
    })
  }

  loadDetail() {
    this.loading = true;
    this.pesanApi = "";
    this.pesanCache = "";
    this.transaksi = null;
    this.transactionService.transactionDetail(this.id).subscribe({
      next: (data) => {
        this.transaksi = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: async (err) => {
        console.log(err);
        if (err.status == 404) {
          this.pesanApi ="Transaksi tidak ditemukan.";
        } else {
          try {
            const dataCache = await this.dex.getDetailTransaksi(this.id);
            if (dataCache !== null) {
              this.transaksi = dataCache;
              this.pesanCache = "Menampilkan detail transaksi terakhir.";
            } else {
              this.pesanApi = "Gagal mengambil detail transaksi. Cache belum tersedia.";
            }
          } catch (error) {
            console.log(error);
            this.pesanApi = "Gagal mengambil cache detail transaksi.";
          }
        }
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }


  dateFormatInd(date: String): string {
    return this.transactionService.dateFormatInd(new Date(date.replace(" ", "T")));
  }

}
