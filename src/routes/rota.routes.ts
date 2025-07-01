/* import { Router } from 'express'
import { encontrarRotaController } from '../controllers/encontrar-rota.controller'
import { param } from 'express-validator'

const router = Router()

const validarRotaId = [
	param('id').isMongoId().withMessage('ID da rota inválido.'),
]
router.get('/rota/:id', validarRotaId, encontrarRotaController)

export { router as rotaRouter }
 */
