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

connectDB().then(() => {
	app.listen(3000, () => {
		console.log('Servidor rodando na porta 3000')
	})
})
