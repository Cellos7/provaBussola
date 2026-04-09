const { Router } = require("express");
Router = require("express");
const Veiculo = require("../models/veiculoModel");
const Acessorio = require("../models/acessorioModel");

exports.criarAcessorio = async (req, res) => {
  try {
    const { nome } = req.body;
    const novoAcessorio = await Acessorio.create({ nome });
    res.status(201).json(novoAcessorio);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar acessorio" });
  }
};

exports.obterAcessorio = async (req, res) => {
  try {
    const acessorios = await Acessorio.findAll();
    res.status(200).json(acessorios);
  } catch (error) {
    res.status(500).json({ error: "Erro ao obter Acessorio" });
  }
};

exports.obterAcessorioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const acessorio = await Acessorio.findByPk(id);
    if (!acessorio) {
      return res.status(404).json({ error: "Acessorio não encontrado" });
    }
    res.status(200).json(acessorio);
  } catch (error) {
    res.status(500).json({ error: "Erro ao obter acessorio" });
  }
};

exports.atualizarAcessorio = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome } = req.body;
    const acessorio = await Acessorio.findByPk(id);
    if (!acessorio) {
      return res.status(404).json({ error: "Acessorio não encontrado" });
    }
    await acessorio.update({ nome });
    res.status(200).json(acessorio);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar Acessorio" });
  }
};

exports.excluirAcessorio = async (req, res) => {
  try {
    const { id } = req.params;
    const acessorio = await Acessorio.findByPk(id);
    if (!acessorio) {
      return res.status(404).json({ error: "Acessorio não encontrado" });
    }
    await acessorio.destroy();
    res.status(200).json({ message: "Acessorio excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir Acessorio" });
  }
};
