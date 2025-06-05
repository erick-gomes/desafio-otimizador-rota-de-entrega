import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { Pontos } from '../models/pontos.model'

export const lerPontosController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const ponto = await Pontos.findOne({
		_id: req.params.id,
	})
	if (!ponto) {
		res.status(404).json({ error: 'Ponto de entrega não encontrado.' })
		return
	}
	res.status(200).json({
		id: ponto._id,
		x: ponto.x,
		y: ponto.y,
	})
}
