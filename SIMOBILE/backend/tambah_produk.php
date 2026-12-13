<?php
require 'koneksi.php';
$nama = trim($_POST['nama'] ?? '');
$hargaBeli = filter_var(
    $_POST['hargaBeli'] ?? '',
    FILTER_VALIDATE_INT
);
$hargaJual = filter_var(
    $_POST['hargaJual'] ?? '',
    FILTER_VALIDATE_INT
);
$stok = filter_var(
    $_POST['stok'] ?? '',
    FILTER_VALIDATE_INT
);
$kategori = trim($_POST['kategori'] ?? '');
$url = trim($_POST['url'] ?? '');

// cek inputan data
if (
    $nama == '' ||
    $kategori == '' ||
    $hargaBeli === false ||
    $hargaJual === false ||
    $stok === false ||
    $hargaBeli < 0 ||
    $hargaJual < 0 ||
    $stok < 0
) {
    http_response_code(400);
    echo json_encode([
        "result" => "error",
        "message" => "Data produk tidak valid."
    ]);
    $conn->close();
    exit;
}

try {

    $stmt = $conn->prepare(
        "INSERT INTO produk
        (nama, hargaBeli, hargaJual, stok, kategori, url)
        VALUES (?, ?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "siiiss",
        $nama,
        $hargaBeli,
        $hargaJual,
        $stok,
        $kategori,
        $url
    );

    if ($stmt->execute()) {
        $arr = [
            "result" => "success",
            "message" => "Produk berhasil ditambahkan.",
            "id" => $conn->insert_id
        ];
    } else {
        http_response_code(500);
        $arr = [
            "result" => "error",
            "message" => "Gagal menyimpan produk."
        ];
    }
    $stmt->close();

} catch (mysqli_sql_exception $e) {
    http_response_code(500);
    $arr = [
        "result" => "error",
        "message" => "Gagal menyimpan produk."
    ];
}
echo json_encode($arr);
$conn->close();
?>