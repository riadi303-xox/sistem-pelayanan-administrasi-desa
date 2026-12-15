-- Database Sistem Pelayanan Administrasi Desa (Pertemuan 1)
-- Jalankan file ini di phpMyAdmin (tab Import) atau terminal mysql

CREATE DATABASE IF NOT EXISTS db_pelayanan_desa;
USE db_pelayanan_desa;

-- Data kependudukan desa
CREATE TABLE IF NOT EXISTS penduduk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nik CHAR(16) NOT NULL UNIQUE,
    no_kk CHAR(16) NOT NULL,
    nama VARCHAR(100) NOT NULL,
    tempat_lahir VARCHAR(50) NOT NULL,
    tanggal_lahir DATE NOT NULL,
    jenis_kelamin ENUM('L','P') NOT NULL,
    agama VARCHAR(20) NOT NULL,
    status_perkawinan VARCHAR(20) NOT NULL,
    pekerjaan VARCHAR(50) NOT NULL,
    alamat VARCHAR(150) NOT NULL,
    rt CHAR(3) NOT NULL,
    rw CHAR(3) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Akun pengguna (admin desa; akun warga dipakai mulai pertemuan 2)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','warga') NOT NULL DEFAULT 'warga',
    penduduk_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (penduduk_id) REFERENCES penduduk(id) ON DELETE SET NULL
);

-- Contoh data penduduk
INSERT IGNORE INTO penduduk (nik, no_kk, nama, tempat_lahir, tanggal_lahir, jenis_kelamin, agama, status_perkawinan, pekerjaan, alamat, rt, rw) VALUES
('3202010101900001', '3202010101100001', 'Ahmad Fauzi', 'Sukabumi', '1990-01-01', 'L', 'Islam', 'Kawin', 'Petani', 'Kp. Cibodas', '001', '002'),
('3202014505950002', '3202010101100002', 'Siti Aminah', 'Bandung', '1995-05-05', 'P', 'Islam', 'Belum Kawin', 'Wiraswasta', 'Kp. Cipanas', '003', '001');

-- Akun admin dibuat lewat: npm run seed  (agar password ter-hash dengan bcrypt)
