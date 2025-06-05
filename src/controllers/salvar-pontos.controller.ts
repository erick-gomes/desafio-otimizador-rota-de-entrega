import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { PontoDeEntrega } from '../models/PontoDeEntrega.model'

export const salvarPontosController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const pontosDeEntrega = await PontoDeEntrega.insertMany(req.body)
	const ids = pontosDeEntrega.map((ponto) => ponto._id)
	res.status(200).json({
		message: 'Pontos de entrega cadastrados com sucesso.',
		ids,
	})
}
