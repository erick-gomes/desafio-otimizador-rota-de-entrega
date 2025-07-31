export interface CriarPontosRequest {
	pontos: { x: number; y: number }[]
}

export interface CriarPontosResponse {
	id: string
	ids: string[]
	message: string
}

export interface BuscarRotaRequest {
	pontosId: string
}

export interface BuscarRotaResponse {
	pontosId: string
	ordemRota: string[]
	distanciaTotal: number
	message?: string
}

export interface BuscarPontosRequest {
	id: string
}

export interface BuscarPontosResponse {
	id: string
	pontos: { id: string; x: number; y: number }[]
}
