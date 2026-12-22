export function criarRotas() {
  const router = Router();

  router.get("/", (req,res)=> res.redirect("/excursoes"))
  router.get("/excursoes", excursoesController.pagina)
  router.get("/api/agencias",agenciasController.listar)
  router.post("/api/agencias",agenciasController.criar)
  router.get("/api/excursoes",excursoesController.listar)
  router.post("/api/excursoes",excursoesController.criar)
  
  return router;
}