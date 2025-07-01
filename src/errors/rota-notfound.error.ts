export class RotaNotFoundError extends Error {
	constructor() {
		super('Conjunto de pontos não encontrado.')
	}
}
