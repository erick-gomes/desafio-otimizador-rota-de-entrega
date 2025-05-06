import type { PontoDeEntregaDTO } from './PontoDeEntregaDTO'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs/promises'

const pontosDeEntrega: PontoDeEntregaDTO[] = [
    { id: randomUUID(), x: 0, y: 0 },
    { id: randomUUID(), x: 10, y: 5 },
    { id: randomUUID(), x: 5, y: 12 },
    { id: randomUUID(), x: 8, y: 3 },
    { id: randomUUID(), x: 2, y: 8 },
]

fs.writeFile(
    'public/pontosDeEntrega.json', 
    JSON.stringify(pontosDeEntrega, null, 4), 'utf-8'
).then(() => {
    console.log('Arquivo criado com sucesso!')
})