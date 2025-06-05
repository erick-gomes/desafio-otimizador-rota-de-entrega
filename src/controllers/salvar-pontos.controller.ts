import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { Rotas } from '../models/rotas.model'
import { Pontos } from '../models/pontos.model'
import { SalvarPontosUseCase } from '../useCases/SalvarPontosUseCase'

export const salvarPontosController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const salvarPontosUseCase = new SalvarPontosUseCase()
	const { id, ids } = await salvarPontosUseCase.execute({ pontos: req.body })
	res.status(201).json({
		message: 'Pontos cadastrados com sucesso.',
		id,
		ids,
	})
}
