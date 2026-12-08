<?php
require 'koneksi.php';
$sql = "SELECT * FROM produk ORDER BY id";
$result = $conn->query($sql);
$data = array();
while ($row = $result->fetch_assoc()) {

    $row['id'] = (int) $row['id'];
    $row['hargaBeli'] = (int) $row['hargaBeli'];
    $row['hargaJual'] = (int) $row['hargaJual'];
    $row['stok'] = (int) $row['stok'];
    $data[] = $row;
}
echo json_encode($data);
$conn->close();
?>