const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const { verificarToken } = require('../middleware/authMiddleware');

router.post('/pedidos', verificarToken, pedidoController.crearPedido);
router.get('/pedidos', verificarToken, pedidoController.listarPedidosUsuario);

module.exports = router;
