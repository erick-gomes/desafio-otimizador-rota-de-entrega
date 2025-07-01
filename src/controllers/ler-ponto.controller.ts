/* import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { LerPontoUseCase } from '../useCases/LerPontoUseCase'
import { PontoNotFoundError } from '../useCases/errors/ponto-notfound.error'
import { MongoosePontosRepository } from '../repositories/mongoose/MongoosePontosRepository'

export const lerPontoController: RequestHandler = async (req, res, next) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	try {
		const { id } = req.params
		const useCase = new LerPontoUseCase(new MongoosePontosRepository())
		const response = await useCase.execute({
			id,
		})
		res.status(200).json(response)
	} catch (error) {
		if (error instanceof PontoNotFoundError) {
			res.status(404).json({ error: error.message })
			return
		}
		next(error)
	}
}
 */
