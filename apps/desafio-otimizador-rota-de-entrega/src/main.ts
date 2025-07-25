import 'dotenv/config'
import { NestFactory } from '@nestjs/core'
import { AppModule } from '@single-repo/src/apps/app.module'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)
	await app.listen(Number(process.env.PORT), () => {
		console.log(`Servidor rodando na porta ${process.env.PORT}`)
	})
}
void bootstrap()
