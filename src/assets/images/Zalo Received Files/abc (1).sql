-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 13, 2024 at 06:07 AM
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

--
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
(2014004, 'laptop', 6000, '2030-05-24 06:32:21', 0, 'dsdsa', 5, 20, 'squirrel2.jpg'),
(2024001, 'laptop', 5000, '2030-05-24 06:26:57', 0, 'sdsad', 5, 10, 'squirrel1.jpg'),
(2024002, 'laptop12', 50000, '2030-05-24 06:27:31', 0, 'fdsf', 5, 10, 'squirrel4.jpg'),
(2024003, 'laptop12', 3000, '2030-05-24 06:28:07', 0, 'fdfs', 5, 20, 'squirrel3.jpg');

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
(1, 'admin', '12345', 'adim', 'admin@gmail.com', 909090909, 'hcm', '0'),
(2, 'hoangkhai', '123456', 'cao hoang khai', 'khai@gmail.com', 90909090, 'hcm', '1'),
(9, 'MyAnh', '090909', 'NTMA', 'anh@gmail.com', 90909090, 'hcm', '1'),
(10, 'HMinh', '090909', 'Dinh H Minh', 'minh@gmail.com', 90909090, 'hcm', '1'),
(11, 'quantai', '090909', 'Tran Quan Tai', 'quantai@gmail.com', 90909090, 'hcm', '1'),
(12, 'xiu', '090909', 'Tran Quan Xiu', 'xiu@gmail.com', 90909090, 'hcm', '1');

-- --------------------------------------------------------

--
-- Table structure for table `vdv`
--

CREATE TABLE `vdv` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `yearofbirthday` int(4) NOT NULL,
  `competition` varchar(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vdv`
--

INSERT INTO `vdv` (`id`, `name`, `yearofbirthday`, `competition`) VALUES
(2001002, 'abc', 1990, 'sad'),
(2001003, 'abc', 1990, 'sad'),
(2001004, 'abc', 1990, 'sad'),
(2001005, 'abc', 1990, 'sad'),
(2001008, 'abc', 1190, 'sad'),
(2001009, 'abc', 1190, 'sad'),
(20010010, 'absbdf', 2000, 'sad'),
(20010011, 'absbdf', 2000, 'dang cap nhat'),
(20010012, 'absbdf', 2000, 'fdsfdf');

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
-- Indexes for table `vdv`
--
ALTER TABLE `vdv`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `vdv`
--
ALTER TABLE `vdv`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20010013;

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
  ADD CONSTRAINT `fk_id_user` FOREIGN KEY (`id_user`) REFERENCES `taikhoan` (`id_user`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
