/* import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { SalvarPontosUseCase } from '../useCases/SalvarPontosUseCase'
import { MongoosePontosRepository } from '../repositories/mongoose/MongoosePontosRepository'
import { MongooseRotasRepository } from '../repositories/mongoose/MongooseRotasRepository'

export const salvarPontosController: RequestHandler = async (
	req,
	res,
	next,
) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	try {
		const salvarPontosUseCase = new SalvarPontosUseCase(
			new MongoosePontosRepository(),
			new MongooseRotasRepository(),
		)
		const { id, ids } = await salvarPontosUseCase.execute({
			pontos: req.body,
		})
		res.status(201).json({
			message: 'Pontos cadastrados com sucesso.',
			id,
			ids,
		})
	} catch (error) {
		next(error)
	}
}
 */
