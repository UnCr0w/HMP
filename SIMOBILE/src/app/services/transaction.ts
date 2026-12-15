import { getLocaleMonthNames } from '@angular/common';
import { Service, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ItemTransaksi {
    id: number;
    nama: string;
    hargaJual: number;
    stok: number;
    url: string;
    qty: number;
}
export interface Transaksi {
    id: number;
    tanggal: string;
    items: ItemTransaksi[];
    totalHarga: number;
}
export interface ResponseCheckout {
    result: string;
    message?: string;
    id?: number;
    totalHarga?: number;
}

@Service()
export class Transaction {
    private readonly http = inject(HttpClient);
    private apiUrl: string = "https://ubaya.fun/hybrid/160424021/";

    transactionList(): Observable<Transaksi[]> {
        return this.http.get<Transaksi[]>(this.apiUrl + "transaksi.php");
    }

    transactionDetail(id: number): Observable<Transaksi> {
        return this.http.get<Transaksi>(this.apiUrl + "detail_transaksi.php?id=" + id);
    }

    getTodayTransaction(history: Transaksi[], todayDate: Date): Transaksi[] {
        return history.filter((transaction) => {
            const tanggal = new Date(transaction.tanggal.replace(" ", "T")
            );

            return (
                tanggal.getFullYear() === todayDate.getFullYear() &&
                tanggal.getMonth() === todayDate.getMonth() &&
                tanggal.getDate() === todayDate.getDate()
            );
        });
    }

    getTopProducts(history: Transaksi[]
    ): ItemTransaksi[] {
        const productTotals: ItemTransaksi[] = [];
        for (let transaction of history) {
            for (let item of transaction.items) {
                const existingIndex = productTotals.findIndex(
                    p => p.id === item.id
                );
                if (existingIndex !== -1) {
                    productTotals[existingIndex].qty += item.qty;
                } else {
                    productTotals.push({ ...item });
                }
            }
        }
        productTotals.sort((a, b) => b.qty - a.qty);
        return productTotals;
    }

    getDatesApi(history: Transaksi[]): string[] {
        const allDates: string[] = [];
        for (let transaction of history) {
            const date = transaction.tanggal.substring(0, 10);
            if (!allDates.includes(date)) {
                allDates.push(date);
            }
        }
        return allDates;
    }

    filterRiwayatApi(history: Transaksi[], date: string): Transaksi[] {
        const temp_riwayat: Transaksi[] = [];
        for (let transaction of history) {
            if (transaction.tanggal.substring(0, 10) === date) {
                temp_riwayat.push(transaction);
            }
        }
        return temp_riwayat;
    }

    lstDay: string[] = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    lstMonth: string[] = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    addTransaction(cartItems: ItemTransaksi[]): Observable<ResponseCheckout> {
        const headers = new HttpHeaders({'Content-Type':'application/x-www-form-urlencoded'});
        const body = new URLSearchParams();
        const items = [];
        for (let item of cartItems) {
            items.push({id: item.id,qty: item.qty,hargaJual: item.hargaJual});
        }
        body.set('items', JSON.stringify(items));
        const urlEncodedData = body.toString();
        return this.http.post<ResponseCheckout>(this.apiUrl + "checkout.php", urlEncodedData, { headers }
        );
    }

    todayInd(): string {
        var currentDate = new Date()
        const h = currentDate.getDay();
        const d = currentDate.getDate();
        const m = currentDate.getMonth();
        const y = currentDate.getFullYear();
        return this.lstDay[h] + ', ' + d + ' ' + this.lstMonth[m] + ' ' + y;
    }

    dateFormatInd(date: Date): string {
        const h = date.getDay();
        const d = date.getDate();
        const m = date.getMonth();
        const y = date.getFullYear();
        return this.lstDay[h] + ', ' + d + ' ' + this.lstMonth[m] + ' ' + y;
    }

    formatInd(date: any) {
        const h = date.day;
        const d = date.date;
        const m = date.month;
        const y = date.year;
        return this.lstDay[h] + ', ' + d + ' ' + this.lstMonth[m - 1] + ' ' + y;
    }

}
