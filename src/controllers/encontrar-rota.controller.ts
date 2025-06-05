import type { RequestHandler } from 'express'
import { validationResult } from 'express-validator'
import { Rotas } from '../models/rotas.model'
import type { IPonto } from '../models/pontos.model'
import { CalcularMelhorRotaDeEntregaUseCase } from '../useCases/CalcularMelhorRotaDeEntregaUseCase'

export const encontrarRotaController: RequestHandler = async (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		res.status(400).json({ errors: errors.array() })
		return
	}
	const rotaId = req.params.id
	const rota = await Rotas.findById(rotaId).populate<{ pontos: IPonto[] }>(
		'pontos',
	)

	if (!rota) {
		res.status(404).json({ error: 'Conjunto de pontos não encontrado.' })
		return
	}
	const calcularMelhorRota = new CalcularMelhorRotaDeEntregaUseCase(
		rota.pontos.map((ponto) => ({
			id: ponto._id.toString(),
			x: ponto.x,
			y: ponto.y,
		})),
	)
	const { ordemRota, distanciaTotal } = await calcularMelhorRota.execute()

	res.json({
		message: 'Rota de entrega encontrada com sucesso.',
		ordemRota,
		distanciaTotal,
	})
}
