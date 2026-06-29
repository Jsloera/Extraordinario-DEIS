const express = require('express');
const path = require('path');
require('dotenv').config();

const sequelize = require('./src/config/database');
require('./src/models');
const authRoutes = require('./src/routes/authRoutes');
const perfilRoutes = require('./src/routes/perfilRoutes');
const productoRoutes = require('./src/routes/productoRoutes');
const pedidoRoutes = require('./src/routes/pedidoRoutes');
const direccionRoutes = require('./src/routes/direccionRoutes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api', perfilRoutes);
app.use('/api', productoRoutes);
app.use('/api', pedidoRoutes);
app.use('/api', direccionRoutes);

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('Conexion a la base de datos establecida correctamente');
        app.listen(PORT, () => {
            console.log('Servidor corriendo en el puerto ' + PORT);
        });
    })
    .catch((error) => {
        console.error('No se pudo conectar a la base de datos:', error.message);
    });
