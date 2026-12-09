<?php
require 'koneksi.php';
$sql = "SELECT * FROM transaksi
        ORDER BY tanggal DESC, id DESC";
$result = $conn->query($sql);
$data = array();
$stmt = $conn->prepare(
    "SELECT id, nama, hargaJual, stok, url, qty
     FROM detail_transaksi
     WHERE transaksi_id = ?
     ORDER BY id"
);

while ($row = $result->fetch_assoc()) {
    $id = (int) $row['id'];
    $row['id'] = $id;
    $row['totalHarga'] = (int) $row['totalHarga'];
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $detail = $stmt->get_result();
    $items = array();
    while ($item = $detail->fetch_assoc()) {
        $item['id'] = (int) $item['id'];
        $item['hargaJual'] = (int) $item['hargaJual'];
        $item['stok'] = (int) $item['stok'];
        $item['qty'] = (int) $item['qty'];
        $items[] = $item;
    }
    $row['items'] = $items;
    $data[] = $row;
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>