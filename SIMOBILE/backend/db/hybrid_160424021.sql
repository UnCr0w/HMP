-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 08, 2026 at 07:07 PM
-- Server version: 8.0.46-0ubuntu0.24.04.5
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hybrid_160424021`
--

-- --------------------------------------------------------

--
-- Table structure for table `detail_transaksi`
--

CREATE TABLE `detail_transaksi` (
  `transaksi_id` int NOT NULL,
  `id` int NOT NULL,
  `nama` varchar(100) NOT NULL,
  `hargaJual` int NOT NULL,
  `stok` int NOT NULL,
  `url` text NOT NULL,
  `qty` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `detail_transaksi`
--

INSERT INTO `detail_transaksi` (`transaksi_id`, `id`, `nama`, `hargaJual`, `stok`, `url`, `qty`) VALUES
(1, 1, 'Momogi', 1500, 120, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8mDsDqvfRlHaBFTXIEpDhkrgtmlNAn_drmkV23dc9pg&s=10', 3),
(1, 2, 'Oreo', 9000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVNcbe6KqlkLWQn5h_9gRoHMYIgI_UVr8ZO6I_YFQUg&s=10', 2),
(1, 4, 'Aqua', 4000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbGntsQ_O8tKmJG34XLKgfLFrBuUn-_A2oXU3Fps0_Dg&s=10', 2),
(2, 3, 'Indomie', 3500, 80, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJMuQlO1L1M70aIKcEG7Ppd69QdZooXKo-OUgbEDURpQ&s=10', 5),
(2, 5, 'Teh Pucuk', 4500, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZRHmLmSDV6iBAuZcHOFcN8zjCyAYkSt27SChIf5R-sg&s=10', 3),
(2, 6, 'Beng-beng', 2500, 68, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdijzfstwhLdox9MnEEa0or147MWwSgBKC7qcKzJ_Rg&s=10', 2),
(3, 7, 'Gula 1kg', 20000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB3mc5Gz0RdYWufMNGzLIGMtSkvXA2vP7pi9Ot_gmIZA&s=10', 2),
(3, 8, 'Minyak 1L', 24000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZl-SYfyXwD06K--Xj3cskPgF8qflLrVYqLWFsFEvUvA&s=10', 1),
(4, 9, 'Susu 1L', 18000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs2G5XYlPxPq5QjeuWg5yHkfrRyekrWLNaggavwjqSMg&s=10', 2),
(4, 10, 'Tisu', 7000, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQa6iSHpzETVl3Gs2o_QpIyaVxSJVs2Ho9RIqAwgf_A&s=10', 3),
(4, 11, 'Sabun Batang', 5000, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjpNWwD5PkGlbb2yu1UA4BNl8874pFdeGgnqczzJYE_g&s=10', 2),
(5, 1, 'Momogi', 1500, 120, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8mDsDqvfRlHaBFTXIEpDhkrgtmlNAn_drmkV23dc9pg&s=10', 5),
(5, 3, 'Indomie', 3500, 80, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJMuQlO1L1M70aIKcEG7Ppd69QdZooXKo-OUgbEDURpQ&s=10', 4),
(5, 12, 'Sampo Sachet', 2500, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTof3d81vraoQSFdQI_TKA3HY2zi3Zl1j3yB3Ru2aZOiw&s=10', 3),
(6, 2, 'Oreo', 9000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVNcbe6KqlkLWQn5h_9gRoHMYIgI_UVr8ZO6I_YFQUg&s=10', 3),
(6, 4, 'Aqua', 4000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbGntsQ_O8tKmJG34XLKgfLFrBuUn-_A2oXU3Fps0_Dg&s=10', 4),
(6, 5, 'Teh Pucuk', 4500, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZRHmLmSDV6iBAuZcHOFcN8zjCyAYkSt27SChIf5R-sg&s=10', 2),
(7, 7, 'Gula 1kg', 20000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB3mc5Gz0RdYWufMNGzLIGMtSkvXA2vP7pi9Ot_gmIZA&s=10', 1),
(7, 8, 'Minyak 1L', 24000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZl-SYfyXwD06K--Xj3cskPgF8qflLrVYqLWFsFEvUvA&s=10', 2),
(7, 10, 'Tisu', 7000, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQa6iSHpzETVl3Gs2o_QpIyaVxSJVs2Ho9RIqAwgf_A&s=10', 2),
(8, 6, 'Beng-beng', 2500, 68, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdijzfstwhLdox9MnEEa0or147MWwSgBKC7qcKzJ_Rg&s=10', 4),
(8, 11, 'Sabun Batang', 5000, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjpNWwD5PkGlbb2yu1UA4BNl8874pFdeGgnqczzJYE_g&s=10', 3),
(8, 12, 'Sampo Sachet', 2500, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTof3d81vraoQSFdQI_TKA3HY2zi3Zl1j3yB3Ru2aZOiw&s=10', 2),
(9, 3, 'Indomie', 3500, 80, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJMuQlO1L1M70aIKcEG7Ppd69QdZooXKo-OUgbEDURpQ&s=10', 10),
(9, 4, 'Aqua', 4000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbGntsQ_O8tKmJG34XLKgfLFrBuUn-_A2oXU3Fps0_Dg&s=10', 6),
(10, 2, 'Oreo', 9000, 96, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVNcbe6KqlkLWQn5h_9gRoHMYIgI_UVr8ZO6I_YFQUg&s=10', 2),
(10, 5, 'Teh Pucuk', 4500, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZRHmLmSDV6iBAuZcHOFcN8zjCyAYkSt27SChIf5R-sg&s=10', 4),
(10, 9, 'Susu 1L', 18000, 48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs2G5XYlPxPq5QjeuWg5yHkfrRyekrWLNaggavwjqSMg&s=10', 1),
(10, 10, 'Tisu', 7000, 72, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQa6iSHpzETVl3Gs2o_QpIyaVxSJVs2Ho9RIqAwgf_A&s=10', 1);

-- --------------------------------------------------------

--
-- Table structure for table `produk`
--

CREATE TABLE `produk` (
  `id` int NOT NULL,
  `nama` varchar(100) NOT NULL,
  `hargaBeli` int NOT NULL,
  `hargaJual` int NOT NULL,
  `stok` int NOT NULL,
  `kategori` varchar(50) NOT NULL,
  `url` varchar(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `produk`
--

INSERT INTO `produk` (`id`, `nama`, `hargaBeli`, `hargaJual`, `stok`, `kategori`, `url`) VALUES
(1, 'Momogi', 1000, 1500, 150, 'Snack', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8mDsDqvfRlHaBFTXIEpDhkrgtmlNAn_drmkV23dc9pg&s=10'),
(2, 'Oreo', 7000, 9000, 96, 'Snack', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVNcbe6KqlkLWQn5h_9gRoHMYIgI_UVr8ZO6I_YFQUg&s=10'),
(3, 'Indomie', 2800, 3500, 80, 'Makanan', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJMuQlO1L1M70aIKcEG7Ppd69QdZooXKo-OUgbEDURpQ&s=10'),
(4, 'Aqua', 3000, 4000, 96, 'Minuman', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbGntsQ_O8tKmJG34XLKgfLFrBuUn-_A2oXU3Fps0_Dg&s=10'),
(5, 'Teh Pucuk', 3500, 4500, 48, 'Minuman', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZRHmLmSDV6iBAuZcHOFcN8zjCyAYkSt27SChIf5R-sg&s=10'),
(6, 'Beng-beng', 2000, 2500, 68, 'Snack', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdijzfstwhLdox9MnEEa0or147MWwSgBKC7qcKzJ_Rg&s=10'),
(7, 'Gula 1kg', 17500, 20000, 48, 'Bahan Pokok', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB3mc5Gz0RdYWufMNGzLIGMtSkvXA2vP7pi9Ot_gmIZA&s=10'),
(8, 'Minyak 1L', 21000, 24000, 48, 'Bahan Pokok', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZl-SYfyXwD06K--Xj3cskPgF8qflLrVYqLWFsFEvUvA&s=10'),
(9, 'Susu 1L', 15000, 18000, 48, 'Minuman', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs2G5XYlPxPq5QjeuWg5yHkfrRyekrWLNaggavwjqSMg&s=10'),
(10, 'Tisu', 5000, 7000, 72, 'Kebutuhan Rumah', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQa6iSHpzETVl3Gs2o_QpIyaVxSJVs2Ho9RIqAwgf_A&s=10'),
(11, 'Sabun Batang', 4000, 5000, 72, 'Kebutuhan Rumah', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjpNWwD5PkGlbb2yu1UA4BNl8874pFdeGgnqczzJYE_g&s=10'),
(12, 'Sampo Sachet', 2000, 2500, 72, 'Kebutuhan Rumah', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTof3d81vraoQSFdQI_TKA3HY2zi3Zl1j3yB3Ru2aZOiw&s=10');

-- --------------------------------------------------------

--
-- Table structure for table `transaksi`
--

CREATE TABLE `transaksi` (
  `id` int NOT NULL,
  `tanggal` datetime NOT NULL,
  `totalHarga` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaksi`
--

INSERT INTO `transaksi` (`id`, `tanggal`, `totalHarga`) VALUES
(1, '2026-10-01 08:15:00', 30500),
(2, '2026-10-01 10:30:00', 36000),
(3, '2026-10-02 09:20:00', 64000),
(4, '2026-10-02 14:45:00', 67000),
(5, '2026-10-03 11:10:00', 29000),
(6, '2026-10-03 16:30:00', 52000),
(7, '2026-10-04 09:00:00', 82000),
(8, '2026-10-04 13:25:00', 30000),
(9, '2026-10-05 10:40:00', 59000),
(10, '2026-10-05 15:15:00', 61000);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  ADD PRIMARY KEY (`transaksi_id`,`id`);

--
-- Indexes for table `produk`
--
ALTER TABLE `produk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `produk`
--
ALTER TABLE `produk`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `transaksi`
--
ALTER TABLE `transaksi`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  ADD CONSTRAINT `detail_transaksi_ibfk_1` FOREIGN KEY (`transaksi_id`) REFERENCES `transaksi` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
