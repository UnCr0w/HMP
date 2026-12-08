<?php
require 'koneksi.php';
$result = $conn->query('SELECT * FROM transaksi ORDER BY tanggal DESC, id DESC');
$data = array();
$stmt = $conn->prepare('SELECT id,nama,hargaJual,stok,url,qty FROM detail_transaksi WHERE transaksi_id=? ORDER BY id');
while ($row = $result->fetch_assoc()) {
    $id = (int)$row['id'];
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $items = array();
    $detail = $stmt->get_result();
    while ($item = $detail->fetch_assoc()) {
        $items[] = $item;
    }
    $row['items'] = $items;
    $data[] = $row;
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>