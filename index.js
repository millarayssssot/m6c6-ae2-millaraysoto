const express = require('express');
const app = express();
const PORT = 3000; // Definición del puerto solicitado [cite: 12]

// Ruta raíz (/) con mensaje de bienvenida [cite: 13]
app.get('/', (req, res) => {
    res.send('Servidor de Millaray Soto - API funcionando correctamente.');
});

// Ruta opcional (/ejemplo) solicitada en la pauta [cite: 13]
app.get('/ejemplo', (req, res) => {
    res.send('Esta es la ruta adicional requerida por la actividad.');
});

// Levantar el servidor [cite: 13]
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});