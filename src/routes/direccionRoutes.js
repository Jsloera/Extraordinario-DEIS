const express = require('express');
const router = express.Router();
const direccionController = require('../controllers/direccionController');
const { verificarToken } = require('../middleware/authMiddleware');

router.post('/direcciones', verificarToken, direccionController.crearDireccion);
router.get('/direcciones', verificarToken, direccionController.listarDirecciones);

module.exports = router;
