<?php
require 'koneksi.php';
$id = (int) ($_GET['id'] ?? 0);
$sql = "SELECT * FROM transaksi WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$data = $result->fetch_assoc();
$stmt->close();

if (!$data) {
    http_response_code(404);
    echo json_encode([
        "result" => "error",
        "message" => "Transaksi tidak ditemukan."
    ]);
    $conn->close();
    exit;
}

$data['id'] = (int) $data['id'];
$data['totalHarga'] = (int) $data['totalHarga'];
$sql = "SELECT id, nama, hargaJual, stok, url, qty
        FROM detail_transaksi
        WHERE transaksi_id = ?
        ORDER BY id";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$items = array();

while ($row = $result->fetch_assoc()) {
    $row['id'] = (int) $row['id'];
    $row['hargaJual'] = (int) $row['hargaJual'];
    $row['stok'] = (int) $row['stok'];
    $row['qty'] = (int) $row['qty'];
    $items[] = $row;
}
$data['items'] = $items;
echo json_encode($data);
$stmt->close();
$conn->close();
?>