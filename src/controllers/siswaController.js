const SiswaModel = require('../models/SiswaModel');
const { writeLog } = require('../utils/fileLogger');

/**
 * Validasi input payload Data Siswa.
 */
function validateSiswaPayload(body) {
  const errors = [];
  const requiredFields = [
    { key: 'kode_siswa', label: 'Kode Siswa' },
    { key: 'nama_siswa', label: 'Nama Siswa' },
    { key: 'alamat_siswa', label: 'Alamat Siswa' },
    { key: 'tgl_siswa', label: 'Tanggal Siswa' },
    { key: 'jurusan_siswa', label: 'Jurusan Siswa' },
  ];

  for (const field of requiredFields) {
    if (!body[field.key] || String(body[field.key]).trim() === '') {
      errors.push(`${field.label} wajib diisi.`);
    }
  }

  return errors;
}

exports.getAllSiswa = async (req, res) => {
  try {
    const search = req.query.search || '';
    const data = await SiswaModel.findAll(search);
    res.json({
      success: true,
      message: 'Data siswa berhasil diambil.',
      data,
    });
  } catch (error) {
    writeLog('ERROR', `getAllSiswa: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data siswa.',
      error: error.message,
    });
  }
};

exports.getSiswaById = async (req, res) => {
  try {
    const siswa = await SiswaModel.findById(req.params.id);
    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: 'Data siswa tidak ditemukan.',
      });
    }
    res.json({
      success: true,
      data: siswa,
    });
  } catch (error) {
    writeLog('ERROR', `getSiswaById: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil detail siswa.',
      error: error.message,
    });
  }
};

exports.createSiswa = async (req, res) => {
  try {
    const errors = validateSiswaPayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(' '),
      });
    }

    const existing = await SiswaModel.findByKode(req.body.kode_siswa.trim());
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Kode Siswa "${req.body.kode_siswa}" sudah terdaftar.`,
      });
    }

    const created = await SiswaModel.create({
      kode_siswa: req.body.kode_siswa.trim(),
      nama_siswa: req.body.nama_siswa.trim(),
      alamat_siswa: req.body.alamat_siswa.trim(),
      tgl_siswa: req.body.tgl_siswa,
      jurusan_siswa: req.body.jurusan_siswa.trim(),
    });

    writeLog('INFO', `Menambahkan siswa baru: ${created.kode_siswa} - ${created.nama_siswa}`);
    res.status(201).json({
      success: true,
      message: 'Data siswa berhasil ditambahkan.',
      data: created,
    });
  } catch (error) {
    writeLog('ERROR', `createSiswa: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan data siswa.',
      error: error.message,
    });
  }
};

exports.updateSiswa = async (req, res) => {
  try {
    const errors = validateSiswaPayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(' '),
      });
    }

    const existingById = await SiswaModel.findById(req.params.id);
    if (!existingById) {
      return res.status(404).json({
        success: false,
        message: 'Data siswa tidak ditemukan.',
      });
    }

    const existingByKode = await SiswaModel.findByKode(req.body.kode_siswa.trim());
    if (existingByKode && existingByKode.id !== Number(req.params.id)) {
      return res.status(409).json({
        success: false,
        message: `Kode Siswa "${req.body.kode_siswa}" sudah digunakan siswa lain.`,
      });
    }

    const updated = await SiswaModel.update(req.params.id, {
      kode_siswa: req.body.kode_siswa.trim(),
      nama_siswa: req.body.nama_siswa.trim(),
      alamat_siswa: req.body.alamat_siswa.trim(),
      tgl_siswa: req.body.tgl_siswa,
      jurusan_siswa: req.body.jurusan_siswa.trim(),
    });

    writeLog('INFO', `Memperbarui siswa ID ${req.params.id}: ${updated.kode_siswa}`);
    res.json({
      success: true,
      message: 'Data siswa berhasil diperbarui.',
      data: updated,
    });
  } catch (error) {
    writeLog('ERROR', `updateSiswa: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Gagal memperbarui data siswa.',
      error: error.message,
    });
  }
};

exports.deleteSiswa = async (req, res) => {
  try {
    const existing = await SiswaModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Data siswa tidak ditemukan.',
      });
    }

    await SiswaModel.deleteById(req.params.id);
    writeLog('INFO', `Menghapus siswa: ${existing.kode_siswa} - ${existing.nama_siswa}`);
    res.json({
      success: true,
      message: 'Data siswa berhasil dihapus.',
    });
  } catch (error) {
    writeLog('ERROR', `deleteSiswa: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus data siswa.',
      error: error.message,
    });
  }
};

exports.getJurusan = async (_req, res) => {
  try {
    const data = await SiswaModel.getJurusanList();
    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil daftar jurusan.',
      error: error.message,
    });
  }
};
