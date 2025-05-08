import fs from 'node:fs/promises'
import type { PontoDeEntregaDTO } from './PontoDeEntregaDTO'

interface LerPontosDeEntregaUseCaseResponse {
	status: number
	message: string
	pontosDeEntrega?: PontoDeEntregaDTO[]
}

export class LerPontosDeEntregaUseCase {
	async execute(): Promise<LerPontosDeEntregaUseCaseResponse> {
		try {
			const pontosDeEntrega = await fs.readFile(
				'public/pontosDeEntrega.json',
				'utf-8',
			)
			const pontosDeEntregaParsed = JSON.parse(
				pontosDeEntrega,
			) as PontoDeEntregaDTO[]
			for (const ponto of pontosDeEntregaParsed) {
				if (
					typeof ponto.x !== 'number' ||
					typeof ponto.y !== 'number'
				) {
					return {
						status: 400,
						message: 'Erro: coordenadas inválidas',
					}
				}
				if (ponto.x < 0 || ponto.y < 0) {
					return {
						status: 400,
						message: 'Erro: coordenadas não podem ser negativas',
					}
				}
				if (!ponto.id || typeof ponto.id !== 'string') {
					return {
						status: 400,
						message: 'Erro: ponto de entrega sem id ou inválida',
					}
				}
			}

			return {
				status: 200,
				message: 'Arquivo lido com sucesso',
				pontosDeEntrega: pontosDeEntregaParsed,
			}
		} catch (error) {
			return { status: 500, message: 'Erro interno no servidor' }
		}
	}
}
