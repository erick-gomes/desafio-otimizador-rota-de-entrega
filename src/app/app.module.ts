import { Module } from '@nestjs/common'
import { PontoModule } from './pontos/pontos.module'
import { RotaModule } from './rotas/rotas.module'
import { MongooseModule } from '@nestjs/mongoose'
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { APP_GUARD } from '@nestjs/core'

@Module({
	imports: [
		ThrottlerModule.forRoot([
			{
				ttl: seconds(60),
				limit: 100
			}
		]),
		MongooseModule.forRoot(
			'mongodb+srv://erickgomesdeveloper:RiLpnT5qgbTjqJj0@cluster0.5joisme.mongodb.net/desafio_otimizador_rotas?retryWrites=true&w=majority&appName=Cluster0'
		),
		PontoModule,
		RotaModule
	],
	providers: [
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard
		}
	]
})
export class AppModule {}
