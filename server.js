require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3006; // <--- usa variable de entorno PORT

app.use(express.json());

app.post('/api/ingest-data', (req, res) => {
  console.log('--- Datos recibidos en /log-data ---');
  console.log(req.body);
  console.log('------------------------------------');
  res.status(200).json({ status: true });
});

app.use((req, res) => {
  res.status(200).json({ status: false });
});

app.listen(port, () => {
  console.log(`Servidor Node.js escuchando en http://localhost:${port}`);
  console.log('Listo para recibir solicitudes POST en /log-data');
});