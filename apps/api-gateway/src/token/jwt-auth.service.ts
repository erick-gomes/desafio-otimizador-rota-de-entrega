import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

export interface JwtPayload {
	sub: string
	// Adicione outros campos se necessário
}

@Injectable()
export class JwtAuthService {
	constructor(private readonly jwtService: JwtService) {}

	generateToken(payload: JwtPayload): string {
		return this.jwtService.sign(payload)
	}

	verifyToken(token: string): JwtPayload {
		return this.jwtService.verify(token)
	}
}
