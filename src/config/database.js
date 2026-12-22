const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_sekolah',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/**
 * Menguji koneksi ke database MySQL saat server dijalankan.
 */
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Berhasil terhubung ke database MySQL:', process.env.DB_NAME || 'db_sekolah');
    connection.release();
    return true;
  } catch (error) {
    console.error('Gagal terhubung ke database MySQL:', error.message);
    return false;
  }
}

module.exports = { pool, testConnection };
