const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve os arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Frontend Service rodando em http://localhost:${PORT}`);
});
