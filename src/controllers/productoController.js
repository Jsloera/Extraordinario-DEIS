const { Producto, Categoria } = require('../models');

exports.listarProductos = async (req, res) => {
    try {
        const { categoriaId } = req.query;
        const filtro = categoriaId ? { where: { categoriaId } } : {};

        const productos = await Producto.findAll({
            ...filtro,
            include: [{ model: Categoria, attributes: ['id', 'nombre'] }],
            order: [['nombre', 'ASC']]
        });

        return res.status(200).json(productos);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al listar productos', error: error.message });
    }
};

exports.obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id, {
            include: [{ model: Categoria, attributes: ['id', 'nombre'] }]
        });

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        return res.status(200).json(producto);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al obtener producto', error: error.message });
    }
};

exports.listarCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.findAll({ order: [['nombre', 'ASC']] });
        return res.status(200).json(categorias);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al listar categorias', error: error.message });
    }
};

exports.crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, categoriaId, imagenUrl } = req.body;

        if (!nombre || precio === undefined || stock === undefined || !categoriaId) {
            return res.status(400).json({ mensaje: 'nombre, precio, stock y categoriaId son obligatorios' });
        }

        const nuevoProducto = await Producto.create({ nombre, descripcion, precio, stock, categoriaId, imagenUrl });
        return res.status(201).json(nuevoProducto);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al crear producto', error: error.message });
    }
};

exports.actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        await producto.update(req.body);
        return res.status(200).json(producto);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al actualizar producto', error: error.message });
    }
};

exports.eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        await producto.destroy();
        return res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al eliminar producto', error: error.message });
    }
};
