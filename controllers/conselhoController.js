
const Conselho = require('../models/Conselho');

// Cadastrar um novo conselho
async function criarConselho(req, res) {
  try {
    const novoConselho = await Conselho.create(req.body);

    res.status(201).json(novoConselho);
  } catch (erro) {
    res.status(400).json({
      mensagem: 'Erro ao cadastrar conselho.',
      erro: erro.message
    });
  }
}

// Listar todos os conselhos
async function listarConselhos(req, res) {
  try {
    const conselhos = await Conselho.find();

    res.status(200).json(conselhos);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar conselhos.',
      erro: erro.message
    });
  }
}

// Buscar um conselho pelo ID
async function buscarConselhoPorId(req, res) {
  try {
    const conselho = await Conselho.findById(req.params.id);

    if (!conselho) {
      return res.status(404).json({
        mensagem: 'Conselho não encontrado.'
      });
    }

    res.status(200).json(conselho);
  } catch (erro) {
    res.status(400).json({
      mensagem: 'ID inválido.',
      erro: erro.message
    });
  }
}

// Atualizar um conselho
async function atualizarConselho(req, res) {
  try {
    const conselho = await Conselho.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
  returnDocument: 'after',
  runValidators: true
}
    );

    if (!conselho) {
      return res.status(404).json({
        mensagem: 'Conselho não encontrado.'
      });
    }

    res.status(200).json(conselho);
  } catch (erro) {
    res.status(400).json({
      mensagem: 'Erro ao atualizar conselho.',
      erro: erro.message
    });
  }
}

// Excluir um conselho
async function excluirConselho(req, res) {
  try {
    const conselho = await Conselho.findByIdAndDelete(req.params.id);

    if (!conselho) {
      return res.status(404).json({
        mensagem: 'Conselho não encontrado.'
      });
    }

    res.status(200).json({
      mensagem: 'Conselho excluído com sucesso.'
    });
  } catch (erro) {
    res.status(400).json({
      mensagem: 'Erro ao excluir conselho.',
      erro: erro.message
    });
  }
}

module.exports = {
  criarConselho,
  listarConselhos,
  buscarConselhoPorId,
  atualizarConselho,
  excluirConselho
};
