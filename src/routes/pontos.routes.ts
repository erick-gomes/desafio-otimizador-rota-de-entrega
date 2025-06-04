import { Router } from 'express'
import { lerPontosController } from '../controllers/ler-pontos.controller'
import { salvarPontosController } from '../controllers/salvar-pontos.controller'

const router = Router()

router.post('/pontos', salvarPontosController)
router.get('/pontos/:id', lerPontosController)

export { router as pontosRouter }
