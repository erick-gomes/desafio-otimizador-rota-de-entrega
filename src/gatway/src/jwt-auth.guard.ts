import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const auth = request.headers['authorization'];

    if (!auth || !auth.startsWith('Bearer ')) return false;

    const token = auth.replace('Bearer ', '');
    // Aqui validar com JWT 
    return token === 'secrettoken123'; // valor mockado por enquanto
  }
}
