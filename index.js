const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');

// Configuración del servidor
app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2);

// Middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

// --- RUTA INICIAL ---
app.get('/', (req, res) => {
    res.json({
        "Title": "API de Matemáticas y Geometría",
        "Estado": "En línea"
    });
});

// --- OPERACIONES BÁSICAS ---

// SUMA
app.post('/sumar', (req, res) => {
    const { num1, num2 } = req.body;
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ 'error': 'Faltan numeros para sumar' });
    }
    res.json({ resultado: num1 + num2 });
});

// RESTA
app.post('/restar', (req, res) => {
    const { num1, num2 } = req.body;
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ 'error': 'Faltan numeros para restar' });
    }
    res.json({ resultado: num1 - num2 });
});

// MULTIPLICACIÓN
app.post('/multiplicar', (req, res) => {
    const { num1, num2 } = req.body;
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ 'error': 'Faltan numeros para multiplicar' });
    }
    res.json({ resultado: num1 * num2 });
});

// --- ENDPOINTS DE GEOMETRÍA ---

// 1. CUADRADO (Área y Perímetro)
app.post('/cuadrado', (req, res) => {
    const { lado } = req.body;
    if (!lado) return res.status(400).json({ error: 'Falta el valor del lado' });
    
    res.json({
        figura: "Cuadrado",
        area: lado * lado,
        perimetro: lado * 4
    });
});

// 2. TRIÁNGULO (Área y Perímetro Equilátero)
app.post('/triangulo', (req, res) => {
    const { base, altura } = req.body;
    if (!base || !altura) return res.status(400).json({ error: 'Falta base o altura' });
    
    res.json({
        figura: "Triángulo",
        area: (base * altura) / 2,
        perimetro: base * 3 // Asumiendo que es equilátero (base = todos los lados)
    });
});

// 3. CÍRCULO (Área y Perímetro)
app.post('/circulo', (req, res) => {
    const { radio } = req.body;
    if (!radio) return res.status(400).json({ error: 'Falta el radio' });
    
    // Usamos Math.PI para precisión
    const area = Math.PI * Math.pow(radio, 2);
    const perimetro = 2 * Math.PI * radio;

    res.json({
        figura: "Círculo",
        radio: radio,
        area: parseFloat(area.toFixed(2)),
        perimetro: parseFloat(perimetro.toFixed(2))
    });
});

// Iniciar servidor
app.listen(app.get('port'), () => {
    console.log(`SERVIDOR EN EL PUERTO ${app.get('port')}`);
});