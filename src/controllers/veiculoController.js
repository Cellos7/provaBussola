const { Router } = require("express");
Router = require("express");
const Veiculo = require("../models/veiculoModel");
const Acessorio = require("../models/acessorioModel");

exports.criarVeiculo = async (req, res) => {
  try {
    const { modelo, ano, placa } = req.body;
    const novoVeiculo = await Veiculo.create({ modelo, ano, placa });
    res.status(201).json(novoVeiculo);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar veículo" });
  }
};

exports.obterVeiculos = async (req, res) => {
  try {
    const veiculos = await Veiculo.findAll();
    res.status(200).json(veiculos);
  } catch (error) {
    res.status(500).json({ error: "Erro ao obter veículos" });
  }
};

exports.obterVeiculoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const veiculo = await Veiculo.findByPk(id);
    if (!veiculo) {
      return res.status(404).json({ error: "Veículo não encontrado" });
    }
    res.status(200).json(veiculo);
  } catch (error) {
    res.status(500).json({ error: "Erro ao obter veículo" });
  }
};

exports.atualizarVeiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const { modelo, ano, placa } = req.body;
    const veiculo = await Veiculo.findByPk(id);
    if (!veiculo) {
      return res.status(404).json({ error: "Veículo não encontrado" });
    }
    await veiculo.update({ modelo, ano, placa });
    res.status(200).json(veiculo);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar veículo" });
  }
};

exports.excluirVeiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const veiculo = await Veiculo.findByPk(id);
    if (!veiculo) {
      return res.status(404).json({ error: "Veículo não encontrado" });
    }
    await veiculo.destroy();
    res.status(200).json({ message: "Veículo excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir veículo" });
  }
};
