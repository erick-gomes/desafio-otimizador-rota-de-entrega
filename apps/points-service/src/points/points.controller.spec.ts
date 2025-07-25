import { Test, TestingModule } from '@nestjs/testing';
import { Types } from 'mongoose';
import { PointsController } from './points.controller';
import { PointsService } from './points.service';
import { CreatePontoDto } from './dto/create-ponto.dto';
import { PatchPontoDto } from './dto/patch-pontos.dto';

describe('PointsController', () => {
  let controller: PointsController;
  let service: PointsService;

  const pontoId = new Types.ObjectId();
  const conjuntoPontos = {
    _id: pontoId,
    pontos: [
      { id: new Types.ObjectId(), x: 100, y: 200 },
      { id: new Types.ObjectId(), x: 300, y: 400 }
    ]
  };

  const mockPointsService = {
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PointsController],
      providers: [
        {
          provide: PointsService,
          useValue: mockPointsService
        }
      ]
    }).compile();

    controller = module.get<PointsController>(PointsController);
    service = module.get<PointsService>(PointsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findById', () => {
    it('busca pontos e formata resposta', async () => {
      const params = { id: pontoId.toString() };
      mockPointsService.findById.mockResolvedValue(conjuntoPontos);

      const resultado = await controller.findById(params);

      expect(resultado).toEqual({
        points: {
          id: conjuntoPontos._id,
          pontos: conjuntoPontos.pontos
        }
      });
      expect(service.findById).toHaveBeenCalledWith(pontoId.toString());
    });
  });

  describe('create', () => {
    it('cria pontos e retorna IDs gerados', async () => {
      const novosPontos: CreatePontoDto[] = [
        { x: 100, y: 200 },
        { x: 300, y: 400 }
      ];

      mockPointsService.create.mockResolvedValue(conjuntoPontos);

      const resultado = await controller.create(novosPontos);

      expect(resultado).toEqual({
        message: 'Pontos cadastrados com sucesso.',
        id: conjuntoPontos._id,
        ids: conjuntoPontos.pontos.map(point => point.id)
      });
      expect(service.create).toHaveBeenCalledWith(novosPontos);
    });
  });

  describe('update', () => {
    it('deve atualizar pontos e retornar resposta formatada', async () => {
      const params = { id: pontoId.toString() };
      const pontoParaAtualizar = new Types.ObjectId();
      const body: PatchPontoDto[] = [
        { id: pontoParaAtualizar.toString(), x: 150, y: 250 }
      ];

      mockPointsService.update.mockResolvedValue(conjuntoPontos);

      const resultado = await controller.update(params, body);

      expect(resultado).toEqual({
        id: conjuntoPontos._id,
        pontos: conjuntoPontos.pontos
      });
      expect(service.update).toHaveBeenCalledWith(pontoId.toString(), body);
    });
  });

  describe('delete', () => {
    it('deve deletar pontos e retornar mensagem de sucesso', async () => {
      mockPointsService.delete.mockResolvedValue(undefined);

      const resultado = await controller.delete(pontoId.toString());

      expect(resultado).toEqual({
        message: 'Pontos removidos com sucesso.'
      });
      expect(service.delete).toHaveBeenCalledWith(pontoId.toString());
    });
  });
});