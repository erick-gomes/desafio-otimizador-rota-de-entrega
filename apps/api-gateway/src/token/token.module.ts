import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { JwtAuthService } from './jwt-auth.service'
import { JwtAuthGuard } from './jwt-auth.guard'
import { TokenService } from './token.service'

@Module({
	imports: [
		JwtModule.register({
			secret: process.env.JWT_SECRET || 'jwtsecret',
			signOptions: { expiresIn: '1h' }
		})
	],
	providers: [JwtAuthService, JwtAuthGuard, TokenService],
	exports: [JwtAuthService, JwtAuthGuard, JwtModule, TokenService]
})
export class TokenModule {}
