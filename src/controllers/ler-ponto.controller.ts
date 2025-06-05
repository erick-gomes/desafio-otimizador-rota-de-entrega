import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { LerPontoUseCase } from '../useCases/LerPontoUseCase'

export const lerPontoController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	try {
		const { id } = req.params
		const useCase = new LerPontoUseCase()
		const response = await useCase.execute({
			id,
		})
		res.status(200).json(response)
	} catch (error) {
		if (error) {
			res.status(404).json({ error: 'Ponto de entrega não encontrado.' })
			return
		}
	}
}
