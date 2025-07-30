import { Module } from '@nestjs/common'
import { TokenController } from './token.controller'
import { JwtModule } from '@nestjs/jwt'
import { JwtAuthService } from './jwt-auth.service'
import { JwtAuthGuard } from './jwt-auth.guard'

@Module({
	imports: [
		JwtModule.register({
			secret: process.env.JWT_SECRET || 'jwtsecret',
			signOptions: { expiresIn: '1h' }
		})
	],
	controllers: [TokenController],
	providers: [JwtAuthService, JwtAuthGuard],
	exports: [JwtAuthService, JwtAuthGuard, JwtModule]
})
export class TokenModule {}
