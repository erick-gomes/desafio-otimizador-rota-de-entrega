import { Router } from 'express'
import { lerPontosController } from '../controllers/ler-pontos.controller'
import { salvarPontosController } from '../controllers/salvar-pontos.controller'
import { body, param } from 'express-validator'

const router = Router()

const validarCriacaoPontos = [
	body('')
		.isArray({ min: 1 })
		.withMessage('Os pontos de entrega devem ser um array não vazio.'),
	body('*.x')
		.notEmpty()
		.withMessage('O campo x é obrigatório')
		.bail()
		.isNumeric()
		.withMessage('O campo x deve ser um número'),
	body('*.y')
		.notEmpty()
		.withMessage('O campo y é obrigatório')
		.bail()
		.isNumeric()
		.withMessage('O campo y deve ser um número'),
]
router.post('/pontos', validarCriacaoPontos, salvarPontosController)

const validarBuscaPontos = [param('id').isMongoId()]
router.get('/pontos/:id', validarBuscaPontos, lerPontosController)

export { router as pontosRouter }
