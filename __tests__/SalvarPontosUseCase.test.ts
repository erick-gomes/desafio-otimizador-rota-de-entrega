import { Types } from 'mongoose'
import { CalcularMelhorRotaDeEntregaUseCase } from '../src/useCases/CalcularMelhorRotaDeEntregaUseCase'

describe('Calcular melhor rota de entrega', () => {
	it('deve ser possível calcular a distância entre dois pontos', () => {
		const calcularMelhorRotaDeEntregaUseCase =
			new CalcularMelhorRotaDeEntregaUseCase()
		const ponto1 = {
			_id: new Types.ObjectId(),
			x: 0,
			y: 0,
		}
		const ponto2 = {
			_id: new Types.ObjectId(),
			x: 3,
			y: 4,
		}
		const resultado = calcularMelhorRotaDeEntregaUseCase.calcularDistancia({
			primeiroPontoDeEntrega: ponto1,
			segundoPontoDeEntrega: ponto2,
		})
		expect(resultado.distancia).toBe(5)
	})
})
