
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const conectarBanco = require('./config/database');
const conselhoRoutes = require('./routes/conselhoRoutes');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/conselhos', conselhoRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Conselhos funcionando!' });
});

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  await conectarBanco();

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

iniciarServidor();
