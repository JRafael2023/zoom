const express = require('express');
const app = express();

// Para verificación de dominio de Zoom
app.get('/zoom-verify.html', (req, res) => {
    res.send('zoom-domain-verification=ZOOM_verify_2508b33ca46c4c70b1760bd27a163941');
});

// Callback de Zoom OAuth
app.get('/zoom/callback', async (req, res) => {
    const code = req.query.code;
    const state = req.query.state; // user_id

    console.log('Código recibido:', code);

    // Aquí enviarás el código a Recall.ai
    // Por ahora solo mostramos que funciona

    res.send(`✅ OAuth completado. Code: ${code}`);
});

// Callback de Google Calendar OAuth
app.get('/google/callback', async (req, res) => {
    const code = req.query.code;
    const state = req.query.state;

    console.log('Google code:', code);

    res.send(`✅ Google OAuth completado. Code: ${code}`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});