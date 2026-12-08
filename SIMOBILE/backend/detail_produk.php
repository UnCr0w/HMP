<?php
require 'koneksi.php';
$id = (int) $_GET['id'];
$sql = "SELECT * FROM produk WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$data = $result->fetch_assoc();

if ($data) {

    $data['id'] = (int) $data['id'];
    $data['hargaBeli'] = (int) $data['hargaBeli'];
    $data['hargaJual'] = (int) $data['hargaJual'];
    $data['stok'] = (int) $data['stok'];
    echo json_encode($data);

} else {
    http_response_code(404);
    echo json_encode([
        "result" => "error",
        "message" => "Produk tidak ditemukan."
    ]);
}
$stmt->close();
$conn->close();
?>