-- phpMyAdmin SQL Dump
-- version 5.0.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 26, 2025 at 04:48 AM
-- Server version: 10.4.11-MariaDB
-- PHP Version: 7.4.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gameshop_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `brand`
--

CREATE TABLE `brand` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `img` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `danh_muc`
--

CREATE TABLE `danh_muc` (
  `id` int(11) NOT NULL,
  `ten_danh_muc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mo_ta` text COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `danh_muc`
--

INSERT INTO `danh_muc` (`id`, `ten_danh_muc`, `mo_ta`) VALUES
(1, 'Hành động', 'Các game hành động'),
(2, 'Nhập vai', 'Các game nhập vai RPG'),
(3, 'Chiến thuật', 'Các game chiến thuật'),
(4, 'Phiêu lưu', 'Các game phiêu lưu'),
(5, 'Thể thao', 'Các game thể thao');

-- --------------------------------------------------------

--
-- Table structure for table `favorite`
--

CREATE TABLE `favorite` (
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `time` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `images`
--

CREATE TABLE `images` (
  `id` int(11) NOT NULL,
  `img_view` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orderdetails`
--

CREATE TABLE `orderdetails` (
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) GENERATED ALWAYS AS (`quantity` * `price`) STORED
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_date` datetime DEFAULT current_timestamp(),
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `note` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('pending','shipped','delivered','cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `user_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `date` datetime DEFAULT current_timestamp(),
  `rating` int(11) DEFAULT NULL CHECK (`rating` between 1 and 5),
  `comment` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sanpham`
--

CREATE TABLE `sanpham` (
  `id` int(11) NOT NULL,
  `ten_sp` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gia_ban` decimal(10,2) NOT NULL,
  `giam_gia` decimal(10,2) DEFAULT NULL,
  `nha_phat_trien` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hinh_anh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `la_game_moi` tinyint(1) DEFAULT NULL,
  `la_game_ban_chay` tinyint(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `san_pham`
--

CREATE TABLE `san_pham` (
  `id` int(11) NOT NULL,
  `ten_sp` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gia_ban` decimal(10,2) NOT NULL,
  `gia_goc` decimal(10,2) DEFAULT NULL,
  `giam_gia` int(11) DEFAULT 0,
  `nha_phat_trien` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nha_phat_hanh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hinh_anh` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logo` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mo_ta` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `la_game_moi` tinyint(1) DEFAULT 0,
  `la_game_ban_chay` tinyint(1) DEFAULT 0,
  `sap_ra_mat` tinyint(1) DEFAULT 0,
  `ban_chay_nhat` tinyint(1) DEFAULT 0,
  `ngay_ra_mat` date DEFAULT NULL,
  `id_danh_muc` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `san_pham`
--

INSERT INTO `san_pham` (`id`, `ten_sp`, `gia_ban`, `gia_goc`, `giam_gia`, `nha_phat_trien`, `nha_phat_hanh`, `hinh_anh`, `logo`, `mo_ta`, `la_game_moi`, `la_game_ban_chay`, `sap_ra_mat`, `ban_chay_nhat`, `ngay_ra_mat`, `id_danh_muc`) VALUES
(1, 'Red Dead Redemption 2', '2000000.00', NULL, 0, 'Rockstar Games', NULL, '67e369f39ae69.jpg', 'https://cdn1.epicgames.com/undefined/offer/EGS_RockstarGames_RedDeadRedemption2_IC1-625x625-53323ce93fb72cdb3e849730f6bdce83.png', 'Game cao bồi viễn tây', 1, 0, 0, 0, NULL, 1),
(2, 'Star Wars Jedi', '2000000.00', NULL, 0, 'Respawn Entertainment', NULL, '67e34f41b9a6f.jpg', '', 'Game Star Wars', 1, 0, 0, 0, NULL, 1),
(3, 'Shenmue III', '2000000.00', NULL, 0, 'YsNet || Deep Silver', NULL, '67e34f878f2ec.jpg', 'https://cdn1.epicgames.com/undefined/offer/Game-Logo_ShenmueIII-3168x692-b925655b198cf955c0802f4581faf6a3.png', 'Game phiêu lưu', 1, 0, 0, 0, NULL, 4),
(4, 'Borderlands 3', '2000000.00', NULL, 0, 'Gearbox Software | 2K', NULL, '67e22f0b07f61.jpg', 'https://cdn1.epicgames.com/epic/offer/Oak_Logo_Standard-720x209-8373e0df5612a9952fe79defb32e1322.png', 'Game bắn súng', 1, 0, 0, 0, NULL, 1),
(5, 'The Outer Worlds', '2000000.00', NULL, 0, 'Obsidian Entertainment', NULL, '67e22f1c8250e.jpg', 'https://cdn1.epicgames.com/epic/offer/TheOuterWorlds-logo-dropshadow (1)-5544x2422-448a144fddbb69f460cb660441011eb9.png', 'Game RPG không gian', 1, 0, 0, 0, NULL, 2),
(6, 'Jotun Valhalla Edition', '1000000.00', '2000000.00', 50, 'Thunder Lotus', NULL, '67e22f63a14fd.jpg', NULL, 'Game thần thoại Bắc Âu', 0, 0, 0, 0, NULL, 1),
(7, 'The Escapists', '700000.00', '1000000.00', 30, 'Team17', NULL, '67e22f79a58e6.jpg', NULL, 'Game vượt ngục', 0, 0, 0, 0, NULL, 3),
(8, 'Paranoia', '2000000.00', NULL, 0, 'Konami', NULL, '67e22f94cc3cc.jpg', 'https://cdn1.epicgames.com/undefined/offer/EGS_Bigben_Paranoia_IC1_LogoColor-1850x550-7a55ac537940e1e360edc005fa78e351.png', 'Game kinh dị', 0, 1, 0, 0, NULL, 1),
(9, 'Phoenix Point', '2000000.00', NULL, 0, 'Snapshot Games', NULL, '67e22f9e2dc4c.png', 'https://cdn1.epicgames.com/epic/offer/PhoenixPoint_whitePNG-3220x432-72c3516e13c5ae6b2c89e568b77973c0.png', 'Game chiến thuật', 0, 1, 0, 0, NULL, 3),
(10, 'Arise: A Simple Story', '2000000.00', NULL, 0, 'Piccolo | Techland', NULL, '67e22fbec5f08.jpg', 'https://cdn1.epicgames.com/undefined/offer/EGS_DEVELOPER_ARISE_IC1_WHITE-200x200-791a69d1f9875e505aeb468a1d8dd281.png', 'Game phiêu lưu', 0, 1, 0, 0, NULL, 4),
(11, 'Shenmue III', '2000000.00', NULL, 0, 'Ysnet | Deepsilver', NULL, '67e22fccb020e.jpg', 'https://cdn1.epicgames.com/undefined/offer/Game-Logo_ShenmueIII-3168x692-b925655b198cf955c0802f4581faf6a3.png', 'Game phiêu lưu', 0, 1, 0, 0, NULL, 4),
(12, 'Star Wars Jedi', '2000000.00', NULL, 0, 'Respawn Entertainment', NULL, '67e22fe649dc9.jpg', '', 'Game Star Wars', 0, 1, 0, 0, NULL, 1),
(13, 'MechWarrior 5', '2000000.00', NULL, 0, 'Piranha Games', NULL, '67e2300b395b2.jpg', 'https://cdn1.epicgames.com/undefined/offer/mechwarrior-5-logo-white-gradient-1309x153-289a48edbf524ce429964b2e0606f043.png', 'Game robot chiến đấu', 0, 0, 1, 0, '2025-10-12', 1),
(14, 'Zombie Army 4: Dead War', '2000000.00', NULL, 0, 'Rebellion', NULL, '67e2303a210cb.png', 'https://cdn1.epicgames.com/undefined/offer/EGS_REBELLION_ZOMBIEARMY4_IC1_COLOR_ResizednOptimized-1920x998-778c9fb7e6ed950106326d9961ecd76f.png', 'Game bắn zombie', 0, 0, 1, 0, '2025-04-02', 1),
(15, 'Detroit: Become Human', '2000000.00', NULL, 0, 'Quantic Dream', NULL, '67e2a024deaa1.jpg', 'https://cdn1.epicgames.com/epic/offer/DETROIT_LOGO-960x311-e5a19301369771bc77176429948203d2.png', 'Game phiêu lưu tương lai', 0, 0, 1, 0, '2025-12-12', 4),
(16, 'Death Stranding', '2000000.00', NULL, 0, 'Kojima Productions', NULL, '67e2fa7d9ea80.jpg', '', 'Game phiêu lưu', 0, 0, 1, 0, '2025-09-30', 4),
(17, 'Maneater', '2000000.00', NULL, 0, 'Tripwire Interactive', NULL, 'https://cdn1.epicgames.com/epic/offer/Manater_Epic_PortraitPromo1288x1450 (1)-1288x1450-3f3224ed80617513f63a140ee53a4aff.jpg', 'https://cdn1.epicgames.com/epic/offer/Maneater_Logo-1200x661-09de7acd5f074c912994a55fd878893b.png', 'Game hành động', 0, 0, 1, 0, '2025-01-01', 1),
(18, 'Fortnite Battle Royale', '0.00', NULL, 0, 'Epic Games', NULL, '67e2fcfce1de1.jpg', 'https://cdn1.epicgames.com/epic/offer/Fortnite_logo_white-430x250-dac6db14efb7756ab3c22d0d5457067d-430x250-dac6db14efb7756ab3c22d0d5457067d.png', 'Game battle royale', 0, 0, 0, 1, NULL, 1),
(19, 'Borderlands 3', '1800000.00', NULL, 0, 'Gearbox Software | 2K', NULL, 'https://cdn1.epicgames.com/epic/offer/EN_EGS_Launcher_Takeover_Borderlands_S2-1280x1440-4e2e8a65b68229dc833cf5c4773f23c4.jpg', 'https://cdn1.epicgames.com/epic/offer/Oak_Logo_Standard-720x209-8373e0df5612a9952fe79defb32e1322.png', 'Game bắn súng', 0, 0, 0, 1, NULL, 1),
(20, 'Red Dead Redemption 2', '2000000.00', NULL, 0, 'Rockstar Games', NULL, 'https://cdn1.epicgames.com/undefined/offer/EGS_RockstarGames_RedDeadRedemption2_S2-1280x1440-43b9260015986b748e616f399c6de4dc.jpg', 'https://cdn1.epicgames.com/undefined/offer/EGS_RockstarGames_RedDeadRedemption2_IC1-625x625-53323ce93fb72cdb3e849730f6bdce83.png', 'Game cao bồi viễn tây', 0, 0, 0, 1, NULL, 1),
(21, 'The Outer Worlds', '1600000.00', NULL, 0, 'Obsidian Entertainment', NULL, 'https://cdn1.epicgames.com/epic/offer/ANC_Banner_TOW_NoLogo_1280x1440 (2)-1280x1140-5b445a5bbd0ba31cc63cbcb373ccfaa0.jpg', 'https://cdn1.epicgames.com/epic/offer/TheOuterWorlds-logo-dropshadow (1)-5544x2422-448a144fddbb69f460cb660441011eb9.png', 'Game RPG không gian', 0, 0, 0, 1, NULL, 2),
(22, 'Dauntless', '0.00', NULL, 0, 'Phoenix Labs', NULL, '67e2fa5e4d5b4.jpg', 'https://cdn1.epicgames.com/epic/offer/DauntlessHauntedShadows_Logo-600x200-b01ee63f1ef8e09817c46bc0abd097f5.png', 'Game săn quái vật', 0, 0, 0, 1, NULL, 1),
(30, 'Dauntless', '10000002.99', NULL, 0, 'HG', NULL, '67e2fa5321a38.jpg', NULL, NULL, 1, 0, 0, 0, NULL, NULL),
(31, 'Dauntless', '99999999.99', NULL, 0, 'Phoenix ', NULL, '67e2f704ecd08.jpg', NULL, NULL, 1, 0, 0, 0, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`) VALUES
(1, 'sapchet1109', 'gia.nguyent1109@gmail.com', '$2y$10$wErt2rKyjdUOQowJTKlbiup7GJws8lfnUIp7D7mPzefrvfwDs5xmy');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `brand`
--
ALTER TABLE `brand`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `danh_muc`
--
ALTER TABLE `danh_muc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `favorite`
--
ALTER TABLE `favorite`
  ADD PRIMARY KEY (`product_id`,`user_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `images`
--
ALTER TABLE `images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `orderdetails`
--
ALTER TABLE `orderdetails`
  ADD PRIMARY KEY (`order_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `sanpham`
--
ALTER TABLE `sanpham`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `san_pham`
--
ALTER TABLE `san_pham`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_danh_muc` (`id_danh_muc`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `brand`
--
ALTER TABLE `brand`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `danh_muc`
--
ALTER TABLE `danh_muc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `images`
--
ALTER TABLE `images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sanpham`
--
ALTER TABLE `sanpham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `san_pham`
--
ALTER TABLE `san_pham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=33;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `favorite`
--
ALTER TABLE `favorite`
  ADD CONSTRAINT `favorite_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `san_pham` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `favorite_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `images`
--
ALTER TABLE `images`
  ADD CONSTRAINT `images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `san_pham` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orderdetails`
--
ALTER TABLE `orderdetails`
  ADD CONSTRAINT `orderdetails_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `orderdetails_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `san_pham` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `san_pham` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `san_pham`
--
ALTER TABLE `san_pham`
  ADD CONSTRAINT `san_pham_ibfk_1` FOREIGN KEY (`id_danh_muc`) REFERENCES `danh_muc` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
