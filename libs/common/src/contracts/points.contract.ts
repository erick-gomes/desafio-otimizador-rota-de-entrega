export interface SalvarPontosPayload {
	pontos: { x: number; y: number }[]
}

export interface SalvarPontosResponse {
	id: string
	ids: string[]
	message: string
}

export interface LerPontosPayload {
	id: string
}

export interface LerPontosResponse {
	id: string
	pontos: { id: string; x: number; y: number }[]
}

export interface AtualizarPontosPayload {
	id: string
	pontos: { id: string; x: number; y: number }[]
}

export interface AtualizarPontosResponse {
	id: string
	pontos: { id: string; x: number; y: number }[]
	message?: string
}
