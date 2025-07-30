import {
	Injectable,
	CanActivate,
	ExecutionContext,
	UnauthorizedException
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Request } from 'express'

@Injectable()
export class JwtAuthGuard implements CanActivate {
	constructor(private readonly jwtService: JwtService) {}

	canActivate(context: ExecutionContext): boolean {
		const request = context.switchToHttp().getRequest<Request>()
		const authHeader = request.headers['authorization']
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			throw new UnauthorizedException('Token não fornecido.')
		}
		const token = authHeader.split(' ')[1]
		try {
			this.jwtService.verify(token)
			return true
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
		} catch (_e) {
			throw new UnauthorizedException('Token JWT inválido.')
		}
	}
}
