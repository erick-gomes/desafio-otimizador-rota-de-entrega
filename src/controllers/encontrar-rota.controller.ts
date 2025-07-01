/* import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { CalcularMelhorRotaDeEntregaUseCase } from '../useCases/CalcularMelhorRotaDeEntregaUseCase'
import { RotaNotFoundError } from '../useCases/errors/rota-notfound.error'
import { MongooseRotasRepository } from '../repositories/mongoose/MongooseRotasRepository'

export const encontrarRotaController: RequestHandler = async (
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
		const { id } = req.params
		const calcularMelhorRotaUseCase =
			new CalcularMelhorRotaDeEntregaUseCase(
				new MongooseRotasRepository(),
			)
		const { ordemRota, distanciaTotal } =
			await calcularMelhorRotaUseCase.execute({
				id,
			})
		res.status(200).json({
			message: 'Rota de entrega encontrada com sucesso.',
			ordemRota,
			distanciaTotal,
		})
	} catch (error) {
		if (error instanceof RotaNotFoundError) {
			res.status(404).json({
				error: error.message,
			})
			return
		}
		next(error)
	}
}
 */
