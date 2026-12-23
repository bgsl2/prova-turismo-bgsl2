import { AppError } from "../utils/appError.js";

export function validarAgencias(req, res, next) {
  const {nome, cidade} = req.body ?? {}
  if(!cidade || !nome){ throw new AppError("Somente com cidade e nome preenchidos")}
  next();
}

export function validarExcursoes(req, res, next) {
  const {destino, data, vagas, agenciaId} = req.body ?? {}
  const erros=[]
   if (!destino || !data){ erros.push("precisa ter titulo e data preenchidos")}
   if (!Number.isInteger(agenciaId)){erros.push("agenciaId precisa ser interger")}
   if (!Number.isInteger(vagas) || vagas <= 0){erros.push("Vagas tem que ser número maior que zero")}
  if (erros.length){return res.status(400).json({erros})}
   next();
}