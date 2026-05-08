<<<<<<< HEAD
const { Router } = require('express');
const { listarReferencias, obtenerReferencia, crearReferencia, editarReferencia, cambiarEstadoReferencia } = require('../controllers/referencias.controller');
const router = Router();
router.get('/', listarReferencias);
router.get('/:id', obtenerReferencia);
router.post('/', crearReferencia);
router.put('/:id', editarReferencia);
router.patch('/:id/estado', cambiarEstadoReferencia);
module.exports = router;
=======
const express = require("express");
const router = express.Router();
const {
  buscarReferencias,
  obtenerReferenciaPorId,
} = require("../controllers/referencias.controller");

// GET /api/referencias?busqueda=...&tipo_producto=...&materia_prima=...&ancho=...&sellado=...
router.get("/", buscarReferencias);

// GET /api/referencias/:id
router.get("/:id", obtenerReferenciaPorId);

module.exports = router;
>>>>>>> e7bec0a1668be5b0dce7ebd46332be132fef3276
