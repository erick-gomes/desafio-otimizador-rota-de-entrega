import type { RequestHandler } from 'express'

export const salvarPontosController: RequestHandler = (req, res) => {
	res.json({
		message: 'Pontos de entrega salvos com sucesso',
	})
}
