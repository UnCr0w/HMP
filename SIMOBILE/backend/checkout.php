<?php
require 'koneksi.php';
date_default_timezone_set('Asia/Jakarta');

function gagal($pesan, $status = 400) {
    http_response_code($status);
    echo json_encode([
        "result" => "error",
        "message" => $pesan
    ]);
    exit;
}

// data keranjang
$items = json_decode($_POST['items'] ?? '[]', true);
if (!is_array($items) || count($items) == 0) {
    gagal("Keranjang kosong atau tidak valid.");
}
$totalHarga = 0;
$itemsValid = array();

try {
    foreach ($items as $item) {
        $id = filter_var(
            $item['id'] ?? '',
            FILTER_VALIDATE_INT
        );
        $qty = filter_var(
            $item['qty'] ?? '',
            FILTER_VALIDATE_INT
        );

        if (
            $id === false || $id <= 0 ||
            $qty === false || $qty <= 0
        ) {
            gagal("Data barang tidak valid.");
        }

        $stmt = $conn->prepare(
            "SELECT * FROM produk WHERE id = ?"
        );
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        $produk = $result->fetch_assoc();
        $stmt->close();

        if (!$produk) {
            gagal("Produk tidak ditemukan.", 404);
        }

        if ($qty > (int) $produk['stok']) {
            gagal(
                "Stok " . $produk['nama'] .
                " tidak mencukupi."
            );
        }

        $produk['qty'] = $qty;
        $itemsValid[$id] = $produk;
        $totalHarga +=  (int) $produk['hargaJual'] * $qty;
    }

    //insert transaksi utama
    $tanggal = date("Y-m-d H:i:s");
    $stmt = $conn->prepare("INSERT INTO transaksi (tanggal, totalHarga)
         VALUES (?, ?)");
    $stmt->bind_param(
        "si",
        $tanggal,
        $totalHarga
    );

    if (!$stmt->execute()) {
        gagal("Gagal menyimpan transaksi.", 500);
    }
    $transaksi_id = $conn->insert_id;
    $stmt->close();

    //insert detail_stok dan update produk
    foreach ($itemsValid as $item) {
        $id = (int) $item['id'];
        $nama = $item['nama'];
        $hargaJual = (int) $item['hargaJual'];
        $stok = (int) $item['stok'];
        $url = $item['url'];
        $qty = (int) $item['qty'];

        //simpan detail transaksi
        $stmt = $conn->prepare(
            "INSERT INTO detail_transaksi
             (transaksi_id, id, nama, hargaJual,
              stok, url, qty)
             VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->bind_param(
            "iisiisi",
            $transaksi_id,
            $id,
            $nama,
            $hargaJual,
            $stok,
            $url,
            $qty
        );
        if (!$stmt->execute()) {
            gagal(
                "Gagal menyimpan detail.Periksa riwayat sebelum checkout ulang.",
                500
            );
        }
        $stmt->close();

        //kuramgi stok produk
        $stmt = $conn->prepare(
            "UPDATE produk
             SET stok = stok - ?
             WHERE id = ? AND stok >= ?"
        );
        $stmt->bind_param(
            "iii",
            $qty,
            $id,
            $qty
        );
        if (!$stmt->execute() || $stmt->affected_rows == 0
        ) {
            gagal(
                "Gagal mengurangi stok. Periksa riwayat dan stok sebelum checkout ulang.",
                500
            );
        }
        $stmt->close();
    }

    echo json_encode([
        "result" => "success",
        "message" => "Transaksi berhasil dilakukan.",
        "id" => $transaksi_id,
        "totalHarga" => $totalHarga
    ]);
} catch (mysqli_sql_exception $e) {
    gagal(
        "Terjadi kesalahan database. Periksa riwayat dan stok sebelum checkout ulang.",
        500
    );
}
$conn->close();
?>