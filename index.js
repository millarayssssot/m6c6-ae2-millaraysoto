const express = require('express');
const app = express();
const PORT = 3000; // Definición del puerto solicitado

// Ruta raíz (/) con mensaje de bienvenida 
app.get('/', (req, res) => {
    res.send('Servidor de Millaray Soto - API funcionando correctamente.');
});

// Ruta opcional (/ejemplo) solicitada en la pauta
app.get('/ejemplo', (req, res) => {
    res.send('Esta es la ruta adicional requerida por la actividad.');
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});