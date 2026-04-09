express.require("express");
const router = express.Router();
const acessorioController = require("../controllers/acessorioController");

router.post("/acessorio", acessorioController.criarAcessorio);
router.get("/acessorio/:id", acessorioController.obterAcessorioPorId);
router.put("/acessorio/:id", acessorioController.atualizarAcessorio);
router.delete("/acessorio/:id", acessorioController.excluirAcessorio);
