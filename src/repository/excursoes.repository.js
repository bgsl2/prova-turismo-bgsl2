import { prisma } from "../config/database.js";

export class ExcursoesRepositoryPrisma { 
    async listar() {return prisma.excursao.findMany({ orderBy: {id:"asc"}})}
    async buscarPorId(){ return prisma.excursao.findUnique({inlcude: {agencia: true}, where: {id} })}
    async criar(dados) { return prisma.excursao.create({ data: dados}) }
}

 