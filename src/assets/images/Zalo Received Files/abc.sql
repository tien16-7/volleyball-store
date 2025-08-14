-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 08, 2024 at 08:00 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `abc`
--

-- --------------------------------------------------------

--
-- Table structure for table `dh_chitiet`
--

CREATE TABLE `dh_chitiet` (
  `id_chitiet` int(12) NOT NULL,
  `id_sp` int(12) NOT NULL,
  `id_dh` int(12) NOT NULL,
  `soluong` int(15) NOT NULL,
  `tong_dh` int(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `donhang`
--

CREATE TABLE `donhang` (
  `id_dh` int(12) NOT NULL,
  `id_user` int(12) NOT NULL,
  `tongdh` int(12) NOT NULL,
  `ngaydat` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

CREATE TABLE donhang (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total DECIMAL(10, 2),
    ngay_dat DATETIME
);

CREATE TABLE chitietdonhang (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    price DECIMAL(10, 2)
);
-- Table structure for table `sanpham`
--

CREATE TABLE `sanpham` (
  `id_sp` int(12) NOT NULL,
  `Name` varchar(250) NOT NULL,
  `Price` int(12) NOT NULL,
  `Date_import` datetime NOT NULL,
  `Viewsp` int(12) DEFAULT NULL,
  `Decribe` longtext DEFAULT NULL,
  `Mount` int(12) NOT NULL,
  `Sale` int(12) DEFAULT NULL,
  `image` varchar(250) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sanpham`
--

INSERT INTO `sanpham` (`id_sp`, `Name`, `Price`, `Date_import`, `Viewsp`, `Decribe`, `Mount`, `Sale`, `image`) VALUES
(6, 'laptop5000', 70000, '0000-00-00 00:00:00', 0, 'mieu ta abc bfd', 30, 0, '8.jpg'),
(22, 'laptop', 2000, '0000-00-00 00:00:00', 0, 'dsa', 5, 0, '23.jpg'),
(23323, 'laptop12', 3, '0000-00-00 00:00:00', 0, 'sadas', 5, 20, '28.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `taikhoan`
--

CREATE TABLE `taikhoan` (
  `id_user` int(12) NOT NULL,
  `username` varchar(20) NOT NULL,
  `password` varchar(30) NOT NULL,
  `fullname` varchar(250) NOT NULL,
  `email` varchar(250) NOT NULL,
  `phone` int(10) NOT NULL,
  `address` varchar(250) NOT NULL,
  `position` varchar(12) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `taikhoan`
--

INSERT INTO `taikhoan` (`id_user`, `username`, `password`, `fullname`, `email`, `phone`, `address`, `position`) VALUES
(4, 'admin', '123', 'abc abc', 'thskhai@gmail.com', 2147483647, 'abc', '0');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `dh_chitiet`
--
ALTER TABLE `dh_chitiet`
  ADD PRIMARY KEY (`id_chitiet`),
  ADD KEY `fk_id_sp` (`id_sp`),
  ADD KEY `fk_id_dh` (`id_dh`);

--
-- Indexes for table `donhang`
--
ALTER TABLE `donhang`
  ADD PRIMARY KEY (`id_dh`),
  ADD KEY `fk_id_user` (`id_user`);

--
-- Indexes for table `sanpham`
--
ALTER TABLE `sanpham`
  ADD PRIMARY KEY (`id_sp`);

--
-- Indexes for table `taikhoan`
--
ALTER TABLE `taikhoan`
  ADD PRIMARY KEY (`id_user`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `taikhoan`
--
ALTER TABLE `taikhoan`
  MODIFY `id_user` int(12) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `dh_chitiet`
--
ALTER TABLE `dh_chitiet`
  ADD CONSTRAINT `fk_id_dh` FOREIGN KEY (`id_dh`) REFERENCES `donhang` (`id_dh`),
  ADD CONSTRAINT `fk_id_sp` FOREIGN KEY (`id_sp`) REFERENCES `sanpham` (`id_sp`);

--
-- Constraints for table `donhang`
--
ALTER TABLE `donhang`
  ADD CONSTRAINT `donhang_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `taikhoan` (`id_user`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
