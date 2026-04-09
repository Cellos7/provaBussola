express.require("express");
const router = express.Router();
const veiculoController = require("../controllers/veiculoController");

router.post("/veiculos", veiculoController.criarVeiculo);
router.get("/veiculos/:id", veiculoController.obterVeiculoPorId);
router.put("/veiculos/:id", veiculoController.atualizarVeiculo);
router.delete("/veiculos/:id", veiculoController.excluirVeiculo);
