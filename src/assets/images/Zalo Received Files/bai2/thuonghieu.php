<?php
include_once 'database.php';

if (!class_exists('ThuongHieu')) {
    class ThuongHieu {
        private $conn;

        public function __construct() {
            $db = new Database();
            $this->conn = $db->getConnection();
        }

        public function getall_thuonghieu() {
            try {
                $query = "SELECT * FROM THUONGHIEU";
                $stmt = $this->conn->prepare($query);
                $stmt->execute();
                $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
                return $result ? $result : [];
            } catch (PDOException $e) {
                echo "Lỗi truy vấn: " . $e->getMessage();
                return [];
            }
        }
    }
}
?>
