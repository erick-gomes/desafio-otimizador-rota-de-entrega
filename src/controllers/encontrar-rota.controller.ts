import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { CalcularMelhorRotaDeEntregaUseCase } from '../useCases/CalcularMelhorRotaDeEntregaUseCase'

export const encontrarRotaController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	try {
		const { id } = req.params
		const calcularMelhorRotaUseCase =
			new CalcularMelhorRotaDeEntregaUseCase()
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
		if (error) {
			res.status(404).json({
				error: 'Conjunto de pontos não encontrado.',
			})
			return
		}
	}
}
