export type HealthCheckRequest = Record<string, never>
export interface HealthCheckResponse {
	status: 'ok' | 'error'
	timestamp: string
	service: string
	database: {
		status: 'connected' | 'disconnected'
		name: string
	}
}
