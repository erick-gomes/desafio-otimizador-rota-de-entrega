import { Module } from '@nestjs/common';
import { PontoModule } from './pontos/pontos.module';
import { RotaModule } from './rotas/rotas.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { TokenModule } from './token/token.module';

@Module({
  imports: [
    
    ThrottlerModule.forRoot({
      ttl: 60,    
      limit: 100  
    }),

    MongooseModule.forRoot(String(process.env.DATABASE_URL)),
    PontoModule,
    RotaModule,
    TokenModule
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard
    }
  ]
})
export class AppModule {}
