<?php

class ThuongHieu {
    private $id;
    private $ten;
    private $hinhanh;

    // Hàm khởi tạo mặc định
    public function __construct() {
        $this->id = '';
        $this->ten = '';
        $this->hinhanh = '';
    }

    // Hàm hiển thị thông tin thương hiệu
    public function hienthi() {
        echo "ID: " . $this->id . "<br>";
        echo "Tên: " . $this->ten . "<br>";
        echo "Hình ảnh: " . $this->hinhanh . "<br>";
    }

    // Các phương thức getter và setter
    public function getId() {
        return $this->id;
    }

    public function setId($id) {
        $this->id = $id;
    }

    public function getTen() {
        return $this->ten;
    }

    public function setTen($ten) {
        $this->ten = $ten;
    }

    public function getHinhAnh() {
        return $this->hinhanh;
    }

    public function setHinhAnh($hinhanh) {
        $this->hinhanh = $hinhanh;
    }
}

?>

