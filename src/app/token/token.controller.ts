import { Controller, Get } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

@Controller('token')
export class TokenController {
	constructor(private readonly jwtService: JwtService) {}

	@Get()
	getToken() {
		const token = this.jwtService.sign({ sub: 'user' })
		return { token }
	}
}
