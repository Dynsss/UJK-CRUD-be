const BaseRepository = require('./BaseRepository');
const { pool } = require('../config/database');

/**
 * Model Siswa yang mewarisi BaseRepository untuk mengelola CRUD Data Siswa.
 */
class SiswaModel extends BaseRepository {
  constructor() {
    super(pool, 'siswa');
  }

  /**
   * Mengambil seluruh data siswa dengan relasi kode jurusan dan filter pencarian opsional.
   */
  async findAll(search = '') {
    const keyword = `%${search.trim()}%`;
    const sql = `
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
      WHERE s.kode_siswa LIKE ? OR s.nama_siswa LIKE ? OR s.jurusan_siswa LIKE ?
      ORDER BY s.id DESC
    `;
    const [rows] = await this.pool.query(sql, [keyword, keyword, keyword]);
    return rows;
  }

  async findById(id) {
    const sql = `
      SELECT 
        s.id,
        s.kode_siswa,
        s.nama_siswa,
        s.alamat_siswa,
        DATE_FORMAT(s.tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
        s.jurusan_siswa,
        IFNULL(j.kode_jurusan, '-') AS kode_jurusan
      FROM siswa s
      LEFT JOIN jurusan j ON s.jurusan_siswa = j.nama_jurusan
      WHERE s.id = ?
    `;
    const [rows] = await this.pool.query(sql, [id]);
    return rows[0] || null;
  }

  async findByKode(kodeSiswa) {
    const [rows] = await this.pool.query(
      'SELECT * FROM siswa WHERE kode_siswa = ?',
      [kodeSiswa]
    );
    return rows[0] || null;
  }

  /**
   * Menambahkan data siswa baru menggunakan transaksi database (COMMIT/ROLLBACK).
   */
  async create(data) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const sql = `
        INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
        VALUES (?, ?, ?, ?, ?)
      `;
      const [result] = await connection.query(sql, [
        data.kode_siswa,
        data.nama_siswa,
        data.alamat_siswa,
        data.tgl_siswa,
        data.jurusan_siswa,
      ]);
      await connection.commit();
      return this.findById(result.insertId);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  /**
   * Memperbarui data siswa berdasarkan ID dengan transaksi database.
   */
  async update(id, data) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const sql = `
        UPDATE siswa
        SET kode_siswa = ?, nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, jurusan_siswa = ?
        WHERE id = ?
      `;
      const [result] = await connection.query(sql, [
        data.kode_siswa,
        data.nama_siswa,
        data.alamat_siswa,
        data.tgl_siswa,
        data.jurusan_siswa,
        id,
      ]);
      await connection.commit();
      if (result.affectedRows === 0) return null;
      return this.findById(id);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async getJurusanList() {
    const [rows] = await this.pool.query(
      'SELECT id, kode_jurusan, nama_jurusan FROM jurusan ORDER BY nama_jurusan ASC'
    );
    return rows;
  }
}

module.exports = new SiswaModel();
