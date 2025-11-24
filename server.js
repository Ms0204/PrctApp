const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const usuarios = []; // Base de datos temporal en memoria

// Ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor Express conectado!');
});

// Obtener todos los usuarios
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// Crear usuario
app.post('/usuarios', (req, res) => {
    const { nombre, correo, edad } = req.body;
    if (!nombre || !correo) {
        return res.status(400).json({ mensaje: 'Nombre y correo son requeridos' });
    }
    const nuevoUsuario = { id: Date.now(), nombre, correo, edad };
    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});