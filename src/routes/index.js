import { AgenciasController } from "../controllers/agencias.controller.js";
import { ExcursoesController } from "../controllers/excursoes.routes.js";
import { validarAgencias, validarExcursoes } from "../middlewares/validacao.middleware.js";
import { AgenciaRepositoryPrisma } from "../repository/agencias.repository.js";
import { ExcursoesRepositoryPrisma } from "../repository/excursoes.repository.js";
import { AgenciasService } from "../service/agencias.service.js";
import { ExcursaoService } from "../service/excursao.service.js";

export function criarRotas() {
  const router = Router();

  const agenciasRepo = new AgenciaRepositoryPrisma()
  const agenciasService = new AgenciasService(agenciasRepo)
  const agenciasController = new AgenciasController(agenciasService)

  const excursoesRepo = new ExcursoesRepositoryPrisma()
  const excursoesService = new ExcursaoService(excursoesRepo,agenciasRepo)
  const excursoesController = new ExcursoesController(excursoesService)

  router.get("/", (req,res)=> res.redirect("/excursoes"))
  router.get("/excursoes", excursoesController.pagina)
  router.get("/api/agencias",agenciasController.listar)
  router.post("/api/agencias",validarAgencias, agenciasController.criar)
  router.get("/api/excursoes",excursoesController.listar)
  router.post("/api/excursoes",validarExcursoes, excursoesController.criar)

  return router;
}