-- ==========================================================
-- Skema Database: db_sekolah
-- Tugas Praktik Demonstrasi - Pengembangan Web Node.js & React
-- ==========================================================

CREATE DATABASE IF NOT EXISTS db_sekolah;
USE db_sekolah;

-- 1. Tabel Master Jurusan (Relasi Entitas)
CREATE TABLE IF NOT EXISTS jurusan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kode_jurusan VARCHAR(10) NOT NULL UNIQUE,
    nama_jurusan VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Utama: Data Siswa
CREATE TABLE IF NOT EXISTS siswa (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kode_siswa VARCHAR(20) NOT NULL UNIQUE,
    nama_siswa VARCHAR(100) NOT NULL,
    alamat_siswa TEXT NOT NULL,
    tgl_siswa DATE NOT NULL,
    jurusan_siswa VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Tabel Log Aktivitas Siswa (Diisi otomatis oleh Trigger)
CREATE TABLE IF NOT EXISTS log_aktivitas_siswa (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kode_siswa VARCHAR(20) NOT NULL,
    aksi ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    keterangan VARCHAR(255) NOT NULL,
    waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- Seed Data Awal
-- ==========================================================
INSERT IGNORE INTO jurusan (kode_jurusan, nama_jurusan) VALUES
('RPL', 'Rekayasa Perangkat Lunak'),
('TKJ', 'Teknik Komputer dan Jaringan'),
('DKV', 'Desain Komunikasi Visual'),
('AKL', 'Akuntansi dan Keuangan Lembaga'),
('MPLB', 'Manajemen Perkantoran dan Layanan Bisnis');

INSERT IGNORE INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa) VALUES
('SIS001', 'Ahmad Fauzan', 'Jl. Merdeka No. 10, Jakarta', '2007-05-14', 'Rekayasa Perangkat Lunak'),
('SIS002', 'Siti Nurhaliza', 'Jl. Sudirman No. 25, Bandung', '2007-08-22', 'Teknik Komputer dan Jaringan'),
('SIS003', 'Budi Santoso', 'Jl. Diponegoro No. 5, Surabaya', '2006-11-03', 'Desain Komunikasi Visual');

-- ==========================================================
-- Stored Function: Menghitung total siswa per jurusan
-- ==========================================================
DROP FUNCTION IF EXISTS fn_total_siswa_jurusan;
DELIMITER //
CREATE FUNCTION fn_total_siswa_jurusan(p_jurusan VARCHAR(100))
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;
    SELECT COUNT(*) INTO v_total FROM siswa WHERE jurusan_siswa = p_jurusan;
    RETURN v_total;
END //
DELIMITER ;

-- ==========================================================
-- Stored Procedure: Mengambil data siswa beserta kode jurusan (Relasional)
-- ==========================================================
DROP PROCEDURE IF EXISTS sp_get_siswa_lengkap;
DELIMITER //
CREATE PROCEDURE sp_get_siswa_lengkap()
BEGIN
    SELECT 
        s.id,
        s.kode_siswa,
        s.nama_siswa,
        s.alamat_siswa,
        DATE_FORMAT(s.tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
        s.jurusan_siswa,
        IFNULL(j.kode_jurusan, '-') AS kode_jurusan,
        s.created_at,
        s.updated_at
    FROM siswa s
    LEFT JOIN jurusan j ON s.jurusan_siswa = j.nama_jurusan
    ORDER BY s.id DESC;
END //
DELIMITER ;

-- ==========================================================
-- Trigger: Mencatat aktivitas INSERT, UPDATE, DELETE pada tabel siswa
-- ==========================================================
DROP TRIGGER IF EXISTS trg_after_insert_siswa;
DROP TRIGGER IF EXISTS trg_after_update_siswa;
DROP TRIGGER IF EXISTS trg_after_delete_siswa;

DELIMITER //
CREATE TRIGGER trg_after_insert_siswa
AFTER INSERT ON siswa
FOR EACH ROW
BEGIN
    INSERT INTO log_aktivitas_siswa (kode_siswa, aksi, keterangan)
    VALUES (NEW.kode_siswa, 'INSERT', CONCAT('Menambahkan siswa: ', NEW.nama_siswa));
END //

CREATE TRIGGER trg_after_update_siswa
AFTER UPDATE ON siswa
FOR EACH ROW
BEGIN
    INSERT INTO log_aktivitas_siswa (kode_siswa, aksi, keterangan)
    VALUES (NEW.kode_siswa, 'UPDATE', CONCAT('Memperbarui data siswa: ', NEW.nama_siswa));
END //

CREATE TRIGGER trg_after_delete_siswa
AFTER DELETE ON siswa
FOR EACH ROW
BEGIN
    INSERT INTO log_aktivitas_siswa (kode_siswa, aksi, keterangan)
    VALUES (OLD.kode_siswa, 'DELETE', CONCAT('Menghapus siswa: ', OLD.nama_siswa));
END //
DELIMITER ;

-- ==========================================================
-- Contoh Transaksi (COMMIT & ROLLBACK)
-- ==========================================================
-- START TRANSACTION;
-- INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
-- VALUES ('SIS999', 'Contoh Transaksi', 'Jl. Contoh', '2007-01-01', 'Rekayasa Perangkat Lunak');
-- ROLLBACK; -- atau COMMIT;
