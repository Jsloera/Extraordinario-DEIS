const Usuario = require('./Usuario');
const Direccion = require('./Direccion');
const Categoria = require('./Categoria');
const Producto = require('./Producto');
const Pedido = require('./Pedido');
const DetallePedido = require('./DetallePedido');

Usuario.hasMany(Direccion, { foreignKey: 'usuarioId' });
Direccion.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Usuario.hasMany(Pedido, { foreignKey: 'usuarioId' });
Pedido.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Direccion.hasMany(Pedido, { foreignKey: 'direccionId' });
Pedido.belongsTo(Direccion, { foreignKey: 'direccionId' });

Categoria.hasMany(Producto, { foreignKey: 'categoriaId' });
Producto.belongsTo(Categoria, { foreignKey: 'categoriaId' });

Pedido.hasMany(DetallePedido, { foreignKey: 'pedidoId' });
DetallePedido.belongsTo(Pedido, { foreignKey: 'pedidoId' });

Producto.hasMany(DetallePedido, { foreignKey: 'productoId' });
DetallePedido.belongsTo(Producto, { foreignKey: 'productoId' });

module.exports = {
    Usuario,
    Direccion,
    Categoria,
    Producto,
    Pedido,
    DetallePedido
};
