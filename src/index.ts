import type { PontoDeEntregaDTO } from './PontoDeEntregaDTO'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs/promises'

async function salvarPontosDeEntrega() {
    const pontosDeEntrega: PontoDeEntregaDTO[] = [
        { id: randomUUID(), x: 0, y: 0 },
        { id: randomUUID(), x: 10, y: 5 },
        { id: randomUUID(), x: 5, y: 12 },
        { id: randomUUID(), x: 8, y: 3 },
        { id: randomUUID(), x: 2, y: 8 },
    ]
    try {
        await fs.mkdir('public', { recursive: true })
        await fs.writeFile(
            'public/pontosDeEntrega.json',
            JSON.stringify(pontosDeEntrega, null, 4),
            'utf-8'
        )

        console.log('Arquivo criado com sucesso!')
    } catch (error) {
        console.error('Erro ao criar o arquivo:', error)
    }
}
salvarPontosDeEntrega()
