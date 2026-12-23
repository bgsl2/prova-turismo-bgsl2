import { AppError } from '../utils/appError.js';

export class ExcursaoService {
  constructor(repo, agenciaRepo) { this.repo = repo; this.agenciaRepo = agenciaRepo; }

  async lista() {return await this.repo.listarTodos()}
  async buscarPorId(id) {return await this.repo.buscarPorId(id) }
  async criar({destino, data, vagas, agenciaId}) {
    
    if (!(await this.agenciaRepoRepo.buscarPorId(agenciaId))){throw new AppError("Agencia precisa existir")}
    return this.repo.criar({destino, data, vagas, agenciaId})}
}