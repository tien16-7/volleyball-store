<?php
include_once 'thuonghieu.php';

$thuongHieu = new ThuongHieu();
$danhSachThuongHieu = $thuongHieu->getall_thuonghieu();

if ($danhSachThuongHieu !== false && is_array($danhSachThuongHieu) && count($danhSachThuongHieu) > 0) {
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
    echo "<p>Không có dữ liệu thương hiệu hoặc có lỗi xảy ra khi lấy danh sách.</p>";
}
?>
