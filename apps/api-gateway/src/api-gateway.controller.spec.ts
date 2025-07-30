import { Test, TestingModule } from '@nestjs/testing';
import { RotasController } from '../src/rotas.controller';
import { HttpService } from '@nestjs/axios';
import { of } from 'rxjs';

describe('RotasController', () => {
  let controller: RotasController;
  let httpService: HttpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RotasController],
      providers: [
        {
          provide: HttpService,
          useValue: {
            get: jest.fn().mockReturnValue(of({ data: [{ rota: 'rota-mock' }] })),
          },
        },
      ],
    }).compile();

    controller = module.get<RotasController>(RotasController);
    httpService = module.get<HttpService>(HttpService);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('deve retornar as rotas mockadas do microserviço', async () => {
    const result = await controller.getRotas();
    expect(result).toEqual([{ rota: 'rota-mock' }]);
    expect(httpService.get).toHaveBeenCalledWith('http://rotas-service:3002/rotas');
  });
});
