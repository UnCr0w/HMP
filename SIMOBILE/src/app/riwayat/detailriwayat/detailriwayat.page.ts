import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Transaction, Transaksi } from '../../services/transaction';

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

  constructor(private route: ActivatedRoute, private transactionService: Transaction, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = Number(params['id']);
      this.loadDetail();
    })
  }

  loadDetail() {
    this.loading = true;
    this.pesanApi = "";
    this.transaksi = null;
    this.transactionService.transactionDetail(this.id).subscribe({
      next: (data) => {
        this.transaksi = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.log("Error detail transaksi:", err);
        if (err.status == 404) {
          this.pesanApi = "Transaksi tidak ditemukan.";
        } else {
          this.pesanApi = "Gagal mengambil detail transaksi. Periksa koneksi internet atau server.";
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
