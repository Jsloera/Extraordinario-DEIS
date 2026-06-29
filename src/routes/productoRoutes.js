const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const { verificarToken } = require('../middleware/authMiddleware');

router.get('/productos', productoController.listarProductos);
router.get('/productos/:id', productoController.obtenerProducto);
router.get('/categorias', productoController.listarCategorias);

router.post('/productos', verificarToken, productoController.crearProducto);
router.put('/productos/:id', verificarToken, productoController.actualizarProducto);
router.delete('/productos/:id', verificarToken, productoController.eliminarProducto);

module.exports = router;
