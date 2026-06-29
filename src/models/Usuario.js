const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    rol: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'cliente',
        validate: {
            isIn: [['cliente', 'admin']]
        }
    }
}, {
    tableName: 'usuario',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = Usuario;
