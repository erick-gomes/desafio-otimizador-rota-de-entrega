import { SalvarPontosDeEntregaUseCase } from './useCases/SalvarPontosDeEntregaUseCase'
import { LerPontosDeEntregaUseCase } from './useCases/LerPontosDeEntregaUseCase'
import { CalcularMelhorRotaDeEntregaUseCase } from './useCases/CalcularMelhorRotaDeEntregaUseCase'
import { connectDB } from './db'

connectDB()
const salvarPontosDeEntregaUseCase = new SalvarPontosDeEntregaUseCase()
salvarPontosDeEntregaUseCase
	.execute()
	.then(async (responseSalvarPontosUseCase) => {
		console.log(
			responseSalvarPontosUseCase.status,
			responseSalvarPontosUseCase.message,
		)
		if (responseSalvarPontosUseCase.status === 201) {
			const lerPontosDeEntregaUseCase = new LerPontosDeEntregaUseCase()
			const { status, message, pontosDeEntrega } =
				await lerPontosDeEntregaUseCase.execute()
			console.log(status, message)
			console.log(pontosDeEntrega)
			if (!pontosDeEntrega) return
			const calcularMelhorRotaDeEntregaUseCase =
				new CalcularMelhorRotaDeEntregaUseCase(pontosDeEntrega)
			const calculoDeMelhorRotaResponse =
				await calcularMelhorRotaDeEntregaUseCase.execute()
			if (calculoDeMelhorRotaResponse) {
				console.log(200, 'Melhor rota encontrada com sucesso')
				console.log(calculoDeMelhorRotaResponse)
			}
		}
	})
