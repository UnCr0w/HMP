import { Service } from '@angular/core';
import Dexie from 'dexie';
import { Produk } from './product';
import { Transaksi } from './transaction';

export interface CacheProduk {
    id: number;
    items: Produk[];
}

export interface CacheTransaksi {
    id: number;
    items: Transaksi[];
}

@Service()
export class Dexieservice extends Dexie {
    produkStore: Dexie.Table<CacheProduk, number>;
    transaksiStore: Dexie.Table<CacheTransaksi, number>;

    constructor() {
        super('SIMOBILEDB');
        this.version(1).stores({
            produkStore: 'id',
        });
        this.version(2).stores({
            produkStore: 'id',
            transaksiStore: 'id',
        });
        this.produkStore = this.table('produkStore');
        this.transaksiStore = this.table('transaksiStore');
    }

    async simpanProduk(data: Produk[]): Promise<void> {
        const existingItem = await this.produkStore.get(1);
        if (existingItem) {
            await this.produkStore.update(1, {
                items: data
            });
        } else {
            await this.produkStore.add({
                id: 1,
                items: data
            });
        }
    }

    async simpanTransaksi(data: Transaksi[]): Promise<void> {
        const existingItem = await this.transaksiStore.get(1);
        if (existingItem) {
            await this.transaksiStore.update(1, {
                items: data
            });
        } else {
            await this.transaksiStore.add({
                id: 1,
                items: data
            });
        }
    }

    async getProduk(): Promise<Produk[] | null> {
        const cache = await this.produkStore.get(1);
        if (cache) {
            return cache.items;
        }
        return null;
    }

    async getTransaksi(): Promise<Transaksi[] | null> {
        const cache = await this.transaksiStore.get(1);
        if (cache) {
            return cache.items;
        }
        return null;
    }

    async getDetailProduk(id: number): Promise<Produk | null> {
        const data = await this.getProduk();
        if (data !== null) {
            for (let i = 0; i < data.length; i++) {
                if (data[i].id == id) {
                    return data[i];
                }
            }
        }
        return null;
    }

    async getDetailTransaksi(id: number): Promise<Transaksi | null> {
        const data = await this.getTransaksi();
        if (data !== null) {
            for (let i = 0; i < data.length; i++) {
                if (data[i].id == id) {
                    return data[i];
                }
            }
        }
        return null;
    }
}