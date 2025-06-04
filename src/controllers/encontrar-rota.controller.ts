import type { RequestHandler } from 'express'

export const encontrarRotaController: RequestHandler = (req, res) => {
	res.json({
		message: 'Rota de entrega encontrada com sucesso',
	})
}
