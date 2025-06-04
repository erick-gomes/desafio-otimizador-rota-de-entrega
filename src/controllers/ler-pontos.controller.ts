import type { RequestHandler } from 'express'

export const lerPontosController: RequestHandler = (req, res) => {
	res.json({
		message: 'Pontos de entrega lidos com sucesso',
	})
}
