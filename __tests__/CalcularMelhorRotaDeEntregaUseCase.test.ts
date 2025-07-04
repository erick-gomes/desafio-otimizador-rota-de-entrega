import { Types } from 'mongoose'
import { PontoService } from '../src/app/pontos/pontos.service'
import { RotaService } from '../src/app/rotas/rotas.service'
import { InMemoryRotasRepository } from '../src/repositories/in-memory/InMemoryRotasRepository'
import { InMemoryPontosRepository } from '../src/repositories/in-memory/InMemoryPontosRepository'

describe('Calcular melhor rota de entrega', () => {
	let pontosRepository: InMemoryPontosRepository
	let rotasRepository: InMemoryRotasRepository
	let salvarPontosUseCase: PontoService
	let systemUnderTest: RotaService
	beforeEach(() => {
		pontosRepository = new InMemoryPontosRepository()
		rotasRepository = new InMemoryRotasRepository()
		salvarPontosUseCase = new PontoService(pontosRepository, rotasRepository)
		systemUnderTest = new RotaService(rotasRepository, pontosRepository)
	})
	it('deve ser possível calcular a distância entre dois pontos', () => {
		const ponto1 = {
			_id: new Types.ObjectId(),
			x: 0,
			y: 0
		}
		const ponto2 = {
			_id: new Types.ObjectId(),
			x: 3,
			y: 4
		}
		const resultado = systemUnderTest.calcularDistancia({
			primeiroPontoDeEntrega: ponto1,
			segundoPontoDeEntrega: ponto2
		})
		expect(resultado.distancia).toBe(5)
	})
	it('deve ser possível calcular a melhor rota de entrega', async () => {
		const ponto1Id = new Types.ObjectId()
		const ponto2Id = new Types.ObjectId()
		const ponto3Id = new Types.ObjectId()

		const ponto1 = {
			_id: ponto1Id,
			x: 0,
			y: 0
		}
		const ponto2 = {
			_id: ponto2Id,
			x: 3,
			y: 4
		}
		const ponto3 = {
			_id: ponto3Id,
			x: 6,
			y: 8
		}

		const rota = await salvarPontosUseCase.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})

		const resultado = await systemUnderTest.calcularMelhorRotaDeEntrega({
			pontosId: String(rota.id)
		})

		expect(resultado).toBeDefined()
		expect(resultado.ordemRota).toHaveLength(3)
		expect(resultado.ordemRota[0]).toBe(ponto1Id.toString())
		expect(resultado.ordemRota[1]).toBe(ponto2Id.toString())
		expect(resultado.ordemRota[2]).toBe(ponto3Id.toString())
		expect(resultado.distanciaTotal).toBe(10)
	})
})
