
const express = require('express');
const router = express.Router();

const {
  criarConselho,
  listarConselhos,
  buscarConselhoPorId,
  atualizarConselho,
  excluirConselho
} = require('../controllers/conselhoController');

// Cadastrar um conselho
router.post('/', criarConselho);

// Listar todos os conselhos
router.get('/', listarConselhos);

// Buscar um conselho pelo ID
router.get('/:id', buscarConselhoPorId);

// Atualizar um conselho
router.put('/:id', atualizarConselho);

// Excluir um conselho
router.delete('/:id', excluirConselho);

module.exports = router;
