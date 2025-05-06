import type { PontoDeEntregaDTO } from './PontoDeEntregaDTO'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs/promises'

interface SalvarPontosDeEntregaUseCaseResponse {
    status: number
    message: string
}

export class SalvarPontosDeEntregaUseCase {
    private readonly pontosDeEntrega: PontoDeEntregaDTO[]
    
    constructor() {
        this.pontosDeEntrega = [
            { id: randomUUID(), x: 0, y: 0 },
            { id: randomUUID(), x: 10, y: 5 },
            { id: randomUUID(), x: 5, y: 12 },
            { id: randomUUID(), x: 8, y: 3 },
            { id: randomUUID(), x: 2, y: 8 },
        ]
    }

    async execute(): Promise<SalvarPontosDeEntregaUseCaseResponse> {
        try {
            await fs.mkdir('public', { recursive: true })
            await fs.writeFile(
                'public/pontosDeEntrega.json',
                JSON.stringify(this.pontosDeEntrega, null, 4),
                'utf-8'
            )
        } catch (_error) {
            return { status: 500, message: 'Erro ao criar o arquivo!' }
        }
        return { status: 201, message: 'Arquivo criado com sucesso!' }
    }
}