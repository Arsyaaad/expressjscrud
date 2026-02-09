const express = require('express');
const { getSiswa, createSiswa } = require('../controllers/siswaController.js');
const upload = require("../helpers/upload");

const siswaRoutes = express.Router(); // Deklarasi Router

// Rute untuk mendapatkan data siswa
siswaRoutes.get("/siswa", getSiswa);

// Rute untuk membuat data siswa dengan upload file
siswaRoutes.post("/siswa", upload.single("gambar"), createSiswa);

module.exports = siswaRoutes;
