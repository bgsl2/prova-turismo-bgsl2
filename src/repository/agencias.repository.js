import { prisma } from "../config/database.js";

export class AgenciaRepositoryPrisma { 
    async listar() {return prisma.agencia.findMany({ orderBy: {id:"asc"}})}
    async buscarPorId(){ return prisma.agencia.findUnique({where: {id}})}
    async criar(dados) { return prisma.agencia.create({ data: dados}) }
}