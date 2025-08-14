-- Tạo cơ sở dữ liệu
create database if not exists quanly_sanpham;

-- Sử dụng cơ sở dữ liệu
use quanly_sanpham;

-- Tạo bảng THUONGHIEU
create table if not exists thuonghieu (
    id int primary key auto_increment,
    ten varchar(100) not null,
    hinhanh varchar(255)
);

-- Tạo bảng SANPHAM
create table if not exists sanpham (
    id int primary key auto_increment,
    ten varchar(100) not null,
    gia decimal(10, 2) not null,
    thuonghieu_id int,
    foreign key (thuonghieu_id) references thuonghieu(id)
);

-- Thêm dữ liệu mẫu vào bảng THUONGHIEU
insert into thuonghieu (ten, hinhanh) values
('Apple', 'apple.jpg'),
('Samsung', 'samsung.jpg'),
('Sony', 'sony.jpg'),
('LG', 'lg.jpg'),
('Xiaomi', 'xiaomi.jpg');


insert into sanpham (ten, gia, thuonghieu_id) values
('iPhone 13', 999.99, 1),
('Galaxy S21', 799.99, 2),
('Xperia 1 III', 1199.99, 3),
('LG Velvet', 599.99, 4),
('Redmi note 10', 199.99, 5);