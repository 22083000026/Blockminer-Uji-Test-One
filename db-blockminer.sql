-- 1. Buat Database
CREATE DATABASE IF NOT EXISTS `db-blockminer`;
USE `db-blockminer`;

-- 2. Tabel Users (Menyimpan data pemain/pengguna)
CREATE TABLE `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) NOT NULL,
    `email` VARCHAR(100) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `balance_coins` DECIMAL(20, 8) DEFAULT 0.00000000, -- Menyimpan saldo koin
    `balance_rp` DECIMAL(15, 2) DEFAULT 0.00, -- Konversi ke Rupiah
    `xp` INT DEFAULT 0, -- Experience points dari misi
    `level` INT DEFAULT 1,
    `kyc_status` ENUM('verified', 'unverified', 'pending') DEFAULT 'unverified',
    `referral_code` VARCHAR(10) UNIQUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Tabel Mining Sessions (Untuk fitur Block Miner)
CREATE TABLE `mining_sessions` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `start_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `end_time` TIMESTAMP NULL,
    `coins_mined` DECIMAL(20, 8) DEFAULT 0.00000000,
    `status` ENUM('active', 'completed', 'claimed') DEFAULT 'active',
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

-- 4. Tabel Missions (Berdasarkan INITIAL_MISSIONS di index.tsx)
CREATE TABLE `missions` (
    `id` INT PRIMARY KEY, -- Menggunakan ID statis dari kode jika perlu
    `description` VARCHAR(255), -- Deskripsi manual (karena kode hanya ID)
    `xp_reward` INT NOT NULL,
    `multiplier` INT DEFAULT 1,
    `default_status` VARCHAR(20) DEFAULT 'claimable'
);

-- 5. Tabel User Missions (Tracking misi yang diselesaikan user)
CREATE TABLE `user_missions` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `mission_id` INT NOT NULL,
    `status` ENUM('locked', 'claimable', 'claimed') DEFAULT 'locked',
    `claimed_at` TIMESTAMP NULL,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`mission_id`) REFERENCES `missions`(`id`) ON DELETE CASCADE
);

-- 6. Tabel Marketplace Products (Berdasarkan MARKETPLACE_PRODUCTS di index.tsx)
CREATE TABLE `marketplace_products` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `price` DECIMAL(15, 2) NOT NULL,
    `description` TEXT,
    `image_url` VARCHAR(500),
    `cashback` BOOLEAN DEFAULT FALSE,
    `stock` INT DEFAULT 100,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Tabel Transactions (History Withdraw/Topup)
CREATE TABLE `transactions` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `type` ENUM('withdraw', 'topup', 'purchase', 'mining_reward') NOT NULL,
    `amount` DECIMAL(15, 2) NOT NULL,
    `status` ENUM('pending', 'success', 'failed') DEFAULT 'pending',
    `transaction_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`)
);

-- =============================================
-- SEEDING DATA (Berdasarkan Data Hardcoded di File)
-- =============================================

-- Insert Data Misi (Dari variabel INITIAL_MISSIONS)
INSERT INTO `missions` (`id`, `xp_reward`, `multiplier`, `default_status`, `description`) VALUES
(1, 10, 2, 'claimable', 'Misi Awal Level 1'),
(2, 14, 4, 'claimable', 'Misi Lanjutan Level 2'),
(3, 18, 6, 'claimable', 'Misi Elite Level 3'),
(4, 22, 8, 'claimable', 'Misi Master Level 4'),
(5, 10, 2, 'claimable', 'Misi Harian 1'),
(6, 14, 4, 'claimable', 'Misi Harian 2'),
(7, 18, 6, 'claimable', 'Misi Mingguan 1'),
(8, 22, 8, 'claimable', 'Misi Mingguan 2'),
(9, 10, 2, 'claimable', 'Bonus Login'),
(10, 14, 4, 'claimable', 'Bonus Referral'),
(11, 18, 6, 'claimable', 'Bonus Mining'),
(12, 22, 8, 'claimable', 'Bonus Event');

-- Insert Data Produk (Dari variabel MARKETPLACE_PRODUCTS)
INSERT INTO `marketplace_products` (`id`, `title`, `price`, `image_url`, `cashback`, `description`) VALUES
(1, '7artisans 55mm f/1.4 for Sony E-Mount', 1740000, 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/lens.png?updatedAt=1761394533363', FALSE, 'Lensa potret manual yang sangat baik untuk kamera mirrorless Sony E-mount.'),
(2, 'PRINTER EPSON L3210 All-in-One', 1900000, NULL, FALSE, 'Printer multifungsi hemat tinta.'); 
-- Catatan: Saya menambahkan entri ke-2 sebagai contoh, sesuaikan dengan sisa array di file Anda.