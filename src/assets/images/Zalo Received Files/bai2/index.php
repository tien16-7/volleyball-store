<?php
include_once 'thuonghieu.php';

$thuongHieu = new ThuongHieu();
$danhSachThuongHieu = $thuongHieu->getall_thuonghieu();

if ($danhSachThuongHieu !== false) {
    echo "<h1>Danh sách Thương hiệu</h1>";
    echo "<ul>";
    foreach ($danhSachThuongHieu as $th) {
        echo "<li>";
        echo "ID: " . $th['id'] . ", ";
        echo "Tên: " . $th['ten'] . ", ";
        echo "Hình ảnh: " . $th['hinhanh'];
        echo "</li>";
    }
    echo "</ul>";
} else {
    echo "<p>Có lỗi xảy ra khi lấy danh sách thương hiệu.</p>";
}
?>

<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Danh sách Thương hiệu</title>
</head>
<body>
    <?php include 'hienthi_thuonghieu.php'; ?>
</body>
</html>
