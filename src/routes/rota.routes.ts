import { Router } from 'express'
import { encontrarRotaController } from '../controllers/encontrar-rota.controller'

const router = Router()

router.get('/rota/:id', encontrarRotaController)

export { router as rotaRouter }
