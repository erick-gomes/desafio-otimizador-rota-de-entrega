import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Controller()
export class HealthController {
  constructor(@InjectConnection() private connection: Connection) {}

  @MessagePattern('health_check')
  async checkHealth() {
    const mongoStatus = this.connection.readyState === 1 ? 'connected' : 'disconnected';
    
    return {
      status: mongoStatus === 'connected' ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      service: 'points-service',
      database: {
        status: mongoStatus,
        name: this.connection.name
      }
    };
  }
}