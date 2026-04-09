const acessorioRepository = require("../repositories/acessorioRepository");
const acessorioRepository = require("../repository/acessorioRepository");

exports.criarAcessorio = async (acessorioData) => {
  try {
    const novoAcessorio = await acessorioRepository.criar(acessorioData);
    return novoAcessorio;
  } catch (error) {
    throw new Error("Erro ao criar acessorio: " + error.message);
  }
};

exports.obterAcessorio = async () => {
  try {
    const acessorios = await acessorioRepository.obterTodos();
    return acessorios;
  } catch (error) {
    throw new Error("Erro ao obter acessorio: " + error.message);
  }
};

exports.obterAcessorioPorId = async (id) => {
  try {
    const acessorio = await acessorioRepository.obterPorId(id);
    if (!acessorio) {
      throw new Error("Acessorio não encontrado");
    }
    return acessorio;
  } catch (error) {
    throw new Error("Erro ao obter veículo: " + error.message);
  }
};

exports.atualizarAcessorio = async (id, acessorioData) => {
  try {
    const acessorio = await acessorioRepository.obterPorId(id);
    if (!acessorio) {
      throw new Error("Acessorio não encontrado");
    }
    const acessorioAtualizado = await acessorioRepository.atualizar(
      id,
      acessorioData,
    );
    return acessorioAtualizado;
  } catch (error) {
    throw new Error("Erro ao atualizar veículo: " + error.message);
  }
};

exports.excluirAcessorio = async (id) => {
  try {
    const acessorio = await acessorioRepository.obterPorId(id);
    if (!acessorio) {
      throw new Error("Acessorio não encontrado");
    }
    const acessorioExcluido = await acessorioRepository.excluir(id);
    return acessorioExcluido;
  } catch (error) {
    throw new Error("Erro ao excluir acessorio: " + error.message);
  }
};
