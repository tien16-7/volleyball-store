<?php
if (!class_exists('Database')) {
    class Database {
        private $host = "localhost";
        private $username = "root";
        private $password = ""; // Đảm bảo mật khẩu chính xác, nếu có
        private $database = "quanly_sanpham";
        private $conn;

        public function __construct() {
            try {
                $this->conn = new PDO("mysql:host=$this->host;dbname=$this->database", $this->username, $this->password);
                $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            } catch(PDOException $e) {
                echo "Lỗi kết nối: " . $e->getMessage();
                die();
            }
        }

        public function getConnection() {
            return $this->conn;
        }
    }
}
?>
