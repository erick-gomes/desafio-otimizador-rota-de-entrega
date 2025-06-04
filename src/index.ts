import { SalvarPontosDeEntregaUseCase } from './useCases/SalvarPontosDeEntregaUseCase'
import { LerPontosDeEntregaUseCase } from './useCases/LerPontosDeEntregaUseCase'
import { CalcularMelhorRotaDeEntregaUseCase } from './useCases/CalcularMelhorRotaDeEntregaUseCase'
import { connectDB } from './db'
import express from 'express'
import { pontosRouter } from './routes/pontos.routes'
import { rotaRouter } from './routes/rota.routes'

const app = express()

app.use(express.json())
app.use(pontosRouter)
app.use(rotaRouter)

app.listen(3000, () => {
	console.log('Servidor rodando na porta 3000')
})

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
