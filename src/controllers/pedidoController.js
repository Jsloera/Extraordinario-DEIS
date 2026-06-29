const sequelize = require('../config/database');
const { Pedido, DetallePedido, Producto, Direccion } = require('../models');

exports.crearPedido = async (req, res) => {
    const { direccionId, productos } = req.body;
    const usuarioId = req.usuario.id;

    if (!direccionId || !Array.isArray(productos) || productos.length === 0) {
        return res.status(400).json({ mensaje: 'direccionId y al menos un producto son obligatorios' });
    }

    const transaccion = await sequelize.transaction();

    try {
        const direccion = await Direccion.findOne({ where: { id: direccionId, usuarioId }, transaction: transaccion });
        if (!direccion) {
            await transaccion.rollback();
            return res.status(404).json({ mensaje: 'Direccion no encontrada para este usuario' });
        }

        let total = 0;
        const detalles = [];

        for (const item of productos) {
            const producto = await Producto.findByPk(item.productoId, { transaction: transaccion, lock: true });

            if (!producto) {
                await transaccion.rollback();
                return res.status(404).json({ mensaje: 'Producto con id ' + item.productoId + ' no encontrado' });
            }

            if (producto.stock < item.cantidad) {
                await transaccion.rollback();
                return res.status(409).json({ mensaje: 'Stock insuficiente para ' + producto.nombre + '. Disponible: ' + producto.stock });
            }

            producto.stock -= item.cantidad;
            await producto.save({ transaction: transaccion });

            const subtotal = parseFloat(producto.precio) * item.cantidad;
            total += subtotal;

            detalles.push({
                productoId: producto.id,
                cantidad: item.cantidad,
                precioUnitario: producto.precio
            });
        }

        const nuevoPedido = await Pedido.create({
            usuarioId,
            direccionId,
            estado: 'confirmado',
            total
        }, { transaction: transaccion });

        for (const detalle of detalles) {
            await DetallePedido.create({
                pedidoId: nuevoPedido.id,
                ...detalle
            }, { transaction: transaccion });
        }

        await transaccion.commit();

        return res.status(201).json({
            mensaje: 'Pedido creado correctamente',
            pedidoId: nuevoPedido.id,
            total
        });
    } catch (error) {
        await transaccion.rollback();
        return res.status(500).json({ mensaje: 'Error al crear pedido', error: error.message });
    }
};

exports.listarPedidosUsuario = async (req, res) => {
    try {
        const pedidos = await Pedido.findAll({
            where: { usuarioId: req.usuario.id },
            include: [
                { model: DetallePedido, include: [Producto] },
                { model: Direccion }
            ],
            order: [['fecha', 'DESC']]
        });

        return res.status(200).json(pedidos);
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al listar pedidos', error: error.message });
    }
};
