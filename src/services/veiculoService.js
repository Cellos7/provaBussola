const veiculoRepository = require("../repositories/veiculoRepository");

exports.criarVeiculo = async (veiculoData) => {
  try {
    const novoVeiculo = await veiculoRepository.criar(veiculoData);
    return novoVeiculo;
  } catch (error) {
    throw new Error("Erro ao criar veículo: " + error.message);
  }
};

exports.obterVeiculos = async () => {
  try {
    const veiculos = await veiculoRepository.obterTodos();
    return veiculos;
  } catch (error) {
    throw new Error("Erro ao obter veículos: " + error.message);
  }
};

exports.obterVeiculoPorId = async (id) => {
  try {
    const veiculo = await veiculoRepository.obterPorId(id);
    if (!veiculo) {
      throw new Error("Veículo não encontrado");
    }
    return veiculo;
  } catch (error) {
    throw new Error("Erro ao obter veículo: " + error.message);
  }
};

exports.atualizarVeiculo = async (id, veiculoData) => {
  try {
    const veiculo = await veiculoRepository.obterPorId(id);
    if (!veiculo) {
      throw new Error("Veículo não encontrado");
    }
    const veiculoAtualizado = await veiculoRepository.atualizar(
      id,
      veiculoData,
    );
    return veiculoAtualizado;
  } catch (error) {
    throw new Error("Erro ao atualizar veículo: " + error.message);
  }
};

exports.excluirVeiculo = async (id) => {
  try {
    const veiculo = await veiculoRepository.obterPorId(id);
    if (!veiculo) {
      throw new Error("Veículo não encontrado");
    }
    const veiculoExcluido = await veiculoRepository.excluir(id);
    return veiculoExcluido;
  } catch (error) {
    throw new Error("Erro ao excluir veículo: " + error.message);
  }
};
