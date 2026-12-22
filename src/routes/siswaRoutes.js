const express = require('express');
const siswaController = require('../controllers/siswaController');

const router = express.Router();

router.get('/jurusan', siswaController.getJurusan);
router.get('/siswa', siswaController.getAllSiswa);
router.get('/siswa/:id', siswaController.getSiswaById);
router.post('/siswa', siswaController.createSiswa);
router.put('/siswa/:id', siswaController.updateSiswa);
router.delete('/siswa/:id', siswaController.deleteSiswa);

module.exports = router;
