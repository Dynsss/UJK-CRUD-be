const express = require('express');
const cors = require('cors');
const siswaRoutes = require('./routes/siswaRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'API CRUD Data Siswa (Express.js + MySQL) berjalan dengan baik.',
  });
});

app.use('/api', siswaRoutes);

module.exports = app;
