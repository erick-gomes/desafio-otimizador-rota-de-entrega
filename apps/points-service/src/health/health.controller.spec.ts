import { Test, TestingModule } from '@nestjs/testing';
import { getConnectionToken } from '@nestjs/mongoose';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;
  let mockConnection: any;

  beforeEach(async () => {
    mockConnection = {
      readyState: 1,
      name: 'points-service'
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: getConnectionToken(),
          useValue: mockConnection
        }
      ]
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('retorna status ok quando MongoDB conectado', async () => {
    mockConnection.readyState = 1;

    const resultado = await controller.checkHealth();

    expect(resultado.status).toBe('ok');
    expect(resultado.service).toBe('points-service');
    expect(resultado.database.status).toBe('connected');
  });

  it('retorna status error quando MongoDB desconectado', async () => {
    mockConnection.readyState = 0;

    const resultado = await controller.checkHealth();

    expect(resultado.status).toBe('error');
    expect(resultado.database.status).toBe('disconnected');
  });
});