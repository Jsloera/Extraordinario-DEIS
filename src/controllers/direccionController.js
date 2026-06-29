const { Direccion } = require('../models');

exports.crearDireccion = async (req, res) => {
    try {
        const { calle, numero, colonia, ciudad, estado, codigoPostal } = req.body;
        const usuarioId = req.usuario.id;

        if (!calle || !numero || !colonia || !ciudad || !estado || !codigoPostal) {
            return res.status(400).json({ mensaje: 'Todos los campos de la direccion son obligatorios' });
        }

        const nuevaDireccion = await Direccion.create({
            usuarioId, calle, numero, colonia, ciudad, estado, codigoPostal
        });

        return res.status(201).json(nuevaDireccion);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al crear direccion', error: error.message });
    }
};

exports.listarDirecciones = async (req, res) => {
    try {
        const direcciones = await Direccion.findAll({ where: { usuarioId: req.usuario.id } });
        return res.status(200).json(direcciones);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al listar direcciones', error: error.message });
    }
};
