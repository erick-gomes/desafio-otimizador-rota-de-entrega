import { ClientProxyFactory, Transport } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'

async function main() {
	const client = ClientProxyFactory.create({
		transport: Transport.TCP,
		options: { host: 'localhost', port: 3001 }
	})

	const response = await firstValueFrom(
		client.send({ cmd: 'health_check' }, {})
	)
	console.log('Resposta do health:', response)

	client.close()
}

main()
