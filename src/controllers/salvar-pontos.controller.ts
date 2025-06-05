import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { Rotas } from '../models/rotas.model'
import { Pontos } from '../models/pontos.model'

export const salvarPontosController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const pontos = await Pontos.insertMany(req.body)
	const rota = await Rotas.insertOne({
		pontos: pontos.map((ponto) => ponto._id),
	})
	res.status(201).json({
		message: 'Pontos cadastrados com sucesso.',
		id: rota._id,
		ids: rota.pontos.map((ponto) => ponto._id),
	})
}
