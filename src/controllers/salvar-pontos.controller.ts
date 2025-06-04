import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'

export const salvarPontosController: RequestHandler = (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}

	res.json({
		message: 'Pontos de entrega salvos com sucesso',
	})
}
