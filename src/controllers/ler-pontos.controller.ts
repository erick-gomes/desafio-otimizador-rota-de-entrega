import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { PontoDeEntrega } from '../models/PontoDeEntrega.model'

export const lerPontosController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const pontosDeEntrega = await PontoDeEntrega.findOne({
		_id: req.params.id,
	})
	if (!pontosDeEntrega) {
		res.status(404).json({ error: 'Ponto de entrega não encontrado' })
		return
	}
	res.status(200).json({
		id: pontosDeEntrega._id,
		x: pontosDeEntrega.x,
		y: pontosDeEntrega.y,
	})
}
