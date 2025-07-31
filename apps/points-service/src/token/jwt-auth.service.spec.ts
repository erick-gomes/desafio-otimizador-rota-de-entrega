import { JwtAuthService } from './jwt-auth.service'
import { JwtService } from '@nestjs/jwt'

describe('JwtAuthService', () => {
	let service: JwtAuthService
	let jwtService: JwtService

	beforeEach(() => {
		jwtService = {
			sign: jest.fn().mockReturnValue('signed-token'),
			verify: jest.fn().mockReturnValue({ userId: 1 })
		} as any
		service = new JwtAuthService(jwtService)
	})

	it('deve ser possível gerar um token', () => {
		const payload = { userId: 1 }
		const token = service.generateToken(payload)
		expect(jwtService.sign).toHaveBeenCalledWith(payload)
		expect(token).toBe('signed-token')
	})

	it('deve ser possível verificar um token', () => {
		const token = 'token'
		const result = service.verifyToken(token)
		expect(jwtService.verify).toHaveBeenCalledWith(token)
		expect(result).toEqual({ userId: 1 })
	})

	it('deve ser possível lançar um erro ao verificar token inválido', () => {
		;(jwtService.verify as jest.Mock).mockImplementationOnce(() => {
			throw new Error('Token inválido')
		})
		expect(() => service.verifyToken('invalid-token')).toThrow('Token inválido')
	})
})
