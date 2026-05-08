<<<<<<< HEAD
const { Router } = require('express');
const { listarOrdenes, obtenerOrden, crearOrden, cambiarEstadoOrden, cambiarEstadoProduccionItem } = require('../controllers/ordenes.controller');
const router = Router();
router.get('/', listarOrdenes);
router.get('/:id', obtenerOrden);
router.post('/', crearOrden);
router.patch('/:id/estado', cambiarEstadoOrden);
router.patch('/pedido-item/:pedido_item_id/estado-produccion', cambiarEstadoProduccionItem);
module.exports = router;
=======
const express = require("express");
const router = express.Router();

const ordenesController = require("../controllers/ordenes.controller");

router.get("/por-programar", ordenesController.listarOrdenesPorProgramar);
router.put("/:id/programar", ordenesController.actualizarOrdenConProgramacion);

module.exports = router;
>>>>>>> e7bec0a1668be5b0dce7ebd46332be132fef3276
