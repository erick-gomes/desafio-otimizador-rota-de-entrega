import { ClientProxyFactory, Transport } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'

export const microserviceProviders = [
	{
		provide: POINTS_SERVICE,
		useFactory: () =>
			ClientProxyFactory.create({
				transport: Transport.TCP,
				options: { host: 'localhost', port: 4001 }
			})
	},
	{
		provide: ROUTE_OPTIMIZATION_SERVICE,
		useFactory: () =>
			ClientProxyFactory.create({
				transport: Transport.TCP,
				options: { host: 'localhost', port: 4002 }
			})
	}
]
