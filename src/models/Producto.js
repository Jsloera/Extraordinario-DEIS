const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Producto = sequelize.define('Producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'categoria_id'
    },
    imagenUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'imagen_url'
    }
}, {
    tableName: 'producto',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = Producto;
