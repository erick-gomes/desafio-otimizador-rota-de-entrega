export interface CalcularRotaPayload {
	pontos: { id: string; x: number; y: number }[]
}

export interface CalcularRotaResponse {
	id: string
	ordemRota: string[]
	distanciaTotal: number
	message?: string
}

export interface SalvarRotaPayload {
	pontosId: string
	ordemRota: string[]
	distanciaTotal: number
}

export interface SalvarRotaResponse {
	id: string
	message?: string
}
