import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtAuthService } from './jwt-auth.service'

@Injectable()
export class TokenService {
	constructor(private readonly jwtAuthService: JwtAuthService) {}

	async login(body: { username: string; password: string }) {
		if (body.username === 'admin' && body.password === 'admin') {
			const payload = { sub: body.username }
			const access_token = await Promise.resolve(
				this.jwtAuthService.generateToken(payload)
			)
			return { access_token }
		}
		throw new UnauthorizedException('Credenciais inválidas.')
	}
}
