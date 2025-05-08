import type { PontoDeEntregaDTO } from "./PontoDeEntregaDTO"

type calcularDistanciasEntrePontosResponse = Map<string, Map<string, number>>

interface calcularDistanciaRequest {
    primeiroPontoDeEntrega: PontoDeEntregaDTO,
    segundoPontoDeEntrega: PontoDeEntregaDTO
}

interface calcularDistanciaResponse {
    distancia: number
}

interface calcularMelhorRotaParaPontoInicialRequest {
    id: string
}

interface calcularMelhorRotaParaPontoInicialResponse {
    melhorRota: string[]
    distanciaTotal: number
}

interface CalcularMelhorRotaDeEntregaUseCaseResponse {
    ordemRota: string[]
    distanciaTotal: number
}

export class CalcularMelhorRotaDeEntregaUseCase {
    
    constructor(private pontosDeEntrega: PontoDeEntregaDTO[]) {}

    private calcularDistanciasEntrePontos(): calcularDistanciasEntrePontosResponse {
        const matrizDeDistanciaEntrePontos: calcularDistanciasEntrePontosResponse = new Map()
        for (const pontoDeEntrega of this.pontosDeEntrega) {
            matrizDeDistanciaEntrePontos.set(pontoDeEntrega.id, new Map<string, number>())
        }
        for (let i = 0; i < this.pontosDeEntrega.length; i++) {
            for (let j = i + 1; j < this.pontosDeEntrega.length; j++) {
                const primeiroPontoDeEntrega = this.pontosDeEntrega[i]
                const segundoPontoDeEntrega = this.pontosDeEntrega[j]
                const { distancia } = this.calcularDistancia({ primeiroPontoDeEntrega, segundoPontoDeEntrega })
                matrizDeDistanciaEntrePontos.get(primeiroPontoDeEntrega.id)!.set(segundoPontoDeEntrega.id, distancia)
                matrizDeDistanciaEntrePontos.get(segundoPontoDeEntrega.id)!.set(primeiroPontoDeEntrega.id, distancia)
            }
        }
        return matrizDeDistanciaEntrePontos
    }

    private calcularDistancia({primeiroPontoDeEntrega, segundoPontoDeEntrega}: calcularDistanciaRequest): calcularDistanciaResponse {
        const distanciaX = segundoPontoDeEntrega.x - primeiroPontoDeEntrega.x
        const distanciaY = segundoPontoDeEntrega.y - primeiroPontoDeEntrega.y
        return {
            distancia: Math.sqrt(distanciaX ** 2 + distanciaY ** 2) 
        }
    }
    private calcularMelhorRotaParaPontoInicial ({id}:calcularMelhorRotaParaPontoInicialRequest): calcularMelhorRotaParaPontoInicialResponse {
        const distanciaEntrePontos = this.calcularDistanciasEntrePontos()
        const pontosVisitados = new Set<string>()
        const melhorRota: string[] = []
        let distanciaTotal = 0
        let pontoAtualId = id

        do {
            melhorRota.push(pontoAtualId)
            pontosVisitados.add(pontoAtualId)

            const vizinhos = distanciaEntrePontos.get(pontoAtualId)
            if (!vizinhos) break

            let menorVizinhoId: string | null = null
            let menorDistancia = Number.POSITIVE_INFINITY

            for (const [vizinhoId, distancia] of vizinhos.entries()) {
                if (!pontosVisitados.has(vizinhoId) && distancia < menorDistancia) {
                    menorDistancia = distancia
                    menorVizinhoId = vizinhoId
                }
            }

            if (!menorVizinhoId) break

            pontoAtualId = menorVizinhoId
            distanciaTotal += menorDistancia
        } while (pontosVisitados.size < this.pontosDeEntrega.length)
        return {
            melhorRota,
            distanciaTotal
        }
    }
    
    async execute(): Promise<CalcularMelhorRotaDeEntregaUseCaseResponse> {
        let melhorRota: string[] = []
        let menorDistanciaTotal = Number.POSITIVE_INFINITY

        for (const { id } of this.pontosDeEntrega) {
            const { melhorRota: ordemRota, distanciaTotal } = this.calcularMelhorRotaParaPontoInicial({id})
            if (distanciaTotal < menorDistanciaTotal) {
                menorDistanciaTotal = distanciaTotal
                melhorRota = ordemRota
            }
        }

        return {
            ordemRota: melhorRota,
            distanciaTotal: menorDistanciaTotal
        }
    }
}