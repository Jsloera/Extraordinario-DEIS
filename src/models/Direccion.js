const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Direccion = sequelize.define('Direccion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'usuario_id'
    },
    calle: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    numero: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    colonia: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    ciudad: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    codigoPostal: {
        type: DataTypes.STRING(10),
        allowNull: false,
        field: 'codigo_postal'
    }
}, {
    tableName: 'direccion',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = Direccion;
