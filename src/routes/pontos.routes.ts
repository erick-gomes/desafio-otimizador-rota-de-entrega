import { Router } from 'express'

const router = Router()

router.post('/pontos', (req, res) => {
	res.json({
		message: 'Rota de pontos de entrega',
	})
})

router.get('/pontos/:id', (req, res) => {
	res.json({
		message: 'Rota de pontos de entrega',
	})
})

export { router as pontosRouter }
