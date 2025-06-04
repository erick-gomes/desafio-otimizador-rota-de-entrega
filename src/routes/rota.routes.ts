import { Router } from 'express'

const router = Router()

router.get('/rota/:id', (req, res) => {
	res.json({
		message: 'Rota de entrega encontrada com sucesso',
	})
})

export { router as rotaRouter }
