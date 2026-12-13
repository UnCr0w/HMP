<?php
require 'koneksi.php';
    $id = $_POST['id'] ?? "";
$nama = trim($_POST['nama'] ?? '');
$hargaBeli = filter_var($_POST['hargaBeli'] ?? '',FILTER_VALIDATE_INT);
$hargaJual = filter_var($_POST['hargaJual'] ?? '',FILTER_VALIDATE_INT);
$stok = filter_var($_POST['stok'] ?? '',FILTER_VALIDATE_INT);
$kategori = trim($_POST['kategori'] ?? '');
$url = trim($_POST['url'] ?? '');

if (
    $id === false ||
    $id <= 0 ||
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
    $stmt = $conn->prepare("SELECT id FROM produk WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    $produk = $result->fetch_assoc();
    $stmt->close();
    if (!$produk) {
        http_response_code(404);
        echo json_encode([
            "result" => "error",
            "message" => "Produk tidak ditemukan."
        ]);
        $conn->close();
        exit;
    }
    
    $stmt = $conn->prepare(
        "UPDATE produk
         SET nama = ?,
             hargaBeli = ?,
             hargaJual = ?,
             stok = ?,
             kategori = ?,
             url = ?
         WHERE id = ?"
    );
    $stmt->bind_param(
        "siiissi",
        $nama,
        $hargaBeli,
        $hargaJual,
        $stok,
        $kategori,
        $url,
        $id
    );

    if ($stmt->execute()) {
        $arr = [
            "result" => "success",
            "message" => "Produk berhasil diperbarui.",
            "id" => $id
        ];
    } else {
        http_response_code(500);
        $arr = [
            "result" => "error",
            "message" => "Gagal memperbarui produk."
        ];
    }
    $stmt->close();
} catch (mysqli_sql_exception $e) {
    http_response_code(500);
    $arr = [
        "result" => "error",
        "message" => "Gagal memperbarui produk."
    ];
}
echo json_encode($arr);
$conn->close();
?>