import fs from 'fs/promises'
import type { PontoDeEntregaDTO } from "./PontoDeEntregaDTO";

interface LerPontosDeEntregaUseCaseResponse {
    status: number
    message: string
    pontosDeEntrega?: PontoDeEntregaDTO[]
}

export class LerPontosDeEntregaUseCase {
    async execute(): Promise<LerPontosDeEntregaUseCaseResponse> {
        try {
            const pontosDeEntrega = await fs.readFile('public/pontosDeEntrega.json', 'utf-8')
            const pontosDeEntregaParsed = JSON.parse(pontosDeEntrega) as PontoDeEntregaDTO[]
            return { 
                status: 200, 
                message: 'Arquivo lido com sucesso', 
                pontosDeEntrega: pontosDeEntregaParsed 
            }
        } catch (error) {
            return { status: 500, message: 'Erro interno no servidor' }
        }
    }
}