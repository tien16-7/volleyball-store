CREATE DATABASE IF NOT EXISTS ccc;
USE ccc;

CREATE TABLE IF NOT EXISTS thuonghieu (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ten VARCHAR(100) NOT NULL,
    hinhanh VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS sanpham (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ten VARCHAR(100) NOT NULL,
    gia DECIMAL(10, 2) NOT NULL,
    thuonghieu_id INT,
    FOREIGN KEY (thuonghieu_id) REFERENCES thuonghieu(id)
);
INSERT INTO thuonghieu (ten, hinhanh) VALUES
('Apple', 'apple.jpg'),
('Samsung', 'samsung.jpg'),
('Sony', 'sony.jpg'),
('LG', 'lg.jpg'),
('Xiaomi', 'xiaomi.jpg');
INSERT INTO sanpham (ten, gia, thuonghieu_id) VALUES
('iPhone 13', 999.99, 1),
('Galaxy S21', 799.99, 2),
('Xperia 1 III', 1199.99, 3),
('LG Velvet', 599.99, 4),
('Redmi Note 10', 199.99, 5);
