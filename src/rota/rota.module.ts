import { Module } from '@nestjs/common'
import { RotaController } from './rota.controller'
import { RotaService } from './rotas.service'

@Module({
	controllers: [RotaController],
	providers: [RotaService],
})
export class RotaModule {}
