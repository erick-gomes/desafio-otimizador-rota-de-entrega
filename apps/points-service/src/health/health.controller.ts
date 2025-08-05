import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { InjectConnection } from '@nestjs/mongoose'
import { Connection } from 'mongoose'
import {
	HealthCheckRequest,
	HealthCheckResponse
} from '@app/common/contracts/health.contract'

@Controller()
export class HealthController {
	constructor(@InjectConnection() private connection: Connection) {}

	@MessagePattern({ cmd: 'health_check' })
	async checkHealth(_: HealthCheckRequest): Promise<HealthCheckResponse> {
		const mongoStatus =
			this.connection.readyState === 1 ? 'connected' : 'disconnected'

		return {
			status: mongoStatus === 'connected' ? 'ok' : 'error',
			timestamp: new Date().toISOString(),
			service: 'points-service',
			database: {
				status: mongoStatus,
				name: this.connection.name
			}
		}
	}
}
