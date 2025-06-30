import { connectDB } from './db'
import express from 'express'
import { pontosRouter } from './routes/pontos.routes'
import { rotaRouter } from './routes/rota.routes'
import type { ErrorRequestHandler } from 'express'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)
	app.listen(3000, () => {
		console.log('Servidor rodando na porta 3000')
	})
}
bootstrap()
/* 
const app = express()

app.use(express.json())
app.use(pontosRouter)
app.use(rotaRouter)

const errorDefaultHandler: ErrorRequestHandler = (err, _req, res, _next) => {
	if (err) {
		res.status(500).json({ error: 'Erro interno do servidor' })
	}
}
app.use(errorDefaultHandler)

connectDB().then(() => {
	app.listen(3000, () => {
		console.log('Servidor rodando na porta 3000')
	})
}) */
