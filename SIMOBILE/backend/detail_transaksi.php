<?php
require 'koneksi.php';
$id = (int)($_GET['id'] ?? 0);
$stmt = $conn->prepare('SELECT * FROM transaksi WHERE id=?');
$stmt->bind_param('i', $id);
$stmt->execute();
$data = $stmt->get_result()->fetch_assoc();
$stmt->close();
if (!$data) {
    http_response_code(404);
    echo json_encode(['result'=>'error','message'=>'Transaksi tidak ditemukan.']);
    $conn->close();
    exit;
}
$stmt = $conn->prepare('SELECT id,nama,hargaJual,stok,url,qty FROM detail_transaksi WHERE transaksi_id=? ORDER BY id');
$stmt->bind_param('i', $id);
$stmt->execute();
$result = $stmt->get_result();
$items = array();
while ($row = $result->fetch_assoc()) {
    $items[] = $row;
}
$data['items'] = $items;
echo json_encode($data);
$stmt->close();
$conn->close();
?>