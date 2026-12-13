<?php
require 'koneksi.php';
$id = filter_var($_POST['id'] ?? '',FILTER_VALIDATE_INT);

if ($id === false || $id <= 0) {
    http_response_code(400);
    echo json_encode([
        "result" => "error",
        "message" => "ID produk tidak valid."
    ]);
    $conn->close();
    exit;
}

try {
    $stmt = $conn->prepare("DELETE FROM produk WHERE id = ?");
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $arr = [
                "result" => "success",
                "message" => "Produk berhasil dihapus."
            ];
        } else {
            http_response_code(404);
            $arr = [
                "result" => "error",
                "message" => "Produk tidak ditemukan."
            ];
        }
    } else {
        http_response_code(500);
        $arr = [
            "result" => "error",
            "message" => "Gagal menghapus produk."
        ];
    }
    $stmt->close();
} catch (mysqli_sql_exception $e) {
    http_response_code(500);
    $arr = [
        "result" => "error",
        "message" => "Gagal menghapus produk."
    ];
}
echo json_encode($arr);
$conn->close();
?>