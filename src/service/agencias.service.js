import { AppError } from '../utils/appError.js';

export class EventosService {
  constructor(repo, locaisRepo) { this.repo = repo; this.locaisRepo = locaisRepo; }

  async lista() {return await this.repo.listarTodos()}
  async buscarPorId(id) {return await this.repo.buscarPorId(id) }
  async criar({nome, cidade}) {return this.repo.criar({nome, cidade})}
}