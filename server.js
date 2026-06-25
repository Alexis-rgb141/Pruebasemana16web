const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'marketplace_db'
});

db.connect((err) => {
    if (err) {
        console.error('Error conectando a MySQL:', err);
        return;
    }
    console.log('Conéctado a MySQL en Laragon');
});

app.get('/api/productos', (req, res) => {
    const query = 'SELECT * FROM productos ORDER BY id DESC';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/productos', (req, res) => {
    const { nombre, precio, categoria, url_imagen } = req.body;
    const query = 'INSERT INTO productos (nombre, precio, categoria, url_imagen) VALUES (?, ?, ?, ?)';
    
    db.query(query, [nombre, precio, categoria, url_imagen], (err, result) => {
        if (err) return res.status(500).send("Error en la base de datos: " + err.message);
        res.redirect('/');
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});