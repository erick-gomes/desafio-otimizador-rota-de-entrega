export class PontoNotFoundError extends Error {
	constructor() {
		super('Ponto de entrega não encontrado.')
	}
}
