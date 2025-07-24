import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import { PointsService } from './points.service';
import { Points } from './schemas/point.schema';
import { CreatePontoDto } from './dto/create-ponto.dto';
import { PatchPontoDto } from './dto/patch-pontos.dto';

describe('PointsService', () => {
  let service: PointsService;
  let model: Model<Points>;

  const pontoId = new Types.ObjectId();
  const conjuntoPontos = {
    _id: pontoId,
    pontos: [
      { id: new Types.ObjectId(), x: 100, y: 200 },
      { id: new Types.ObjectId(), x: 300, y: 400 }
    ]
  };

  const mockPointsModel = {
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    deleteOne: jest.fn(),
    save: jest.fn(),
    exec: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PointsService,
        {
          provide: getModelToken(Points.name),
          useValue: mockPointsModel
        }
      ]
    }).compile();

    service = module.get<PointsService>(PointsService);
    model = module.get<Model<Points>>(getModelToken(Points.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findById', () => {
    it('encontra pontos de entrega por ID', async () => {
      mockPointsModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(conjuntoPontos)
      });

      const resultado = await service.findById(pontoId.toString());

      expect(resultado).toEqual(conjuntoPontos);
      expect(mockPointsModel.findById).toHaveBeenCalledWith(pontoId.toString());
    });

    it('falha quando ID não existe', async () => {
      mockPointsModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null)
      });

      await expect(service.findById(pontoId.toString())).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('salva novos pontos de entrega', async () => {
      const novosPontos: CreatePontoDto[] = [
        { x: 100, y: 200 },
        { x: 300, y: 400 }
      ];

      const pontosSalvos = {
        save: jest.fn().mockResolvedValue(conjuntoPontos)
      };

      (service as any).pointsModel = jest.fn().mockReturnValue(pontosSalvos);

      const resultado = await service.create(novosPontos);

      expect(resultado).toEqual(conjuntoPontos);
    });
  });

  describe('update', () => {
    it('deve atualizar pontos com sucesso', async () => {
      const updatePointDtos: PatchPontoDto[] = [
        { id: new Types.ObjectId().toString(), x: 15, y: 25 }
      ];

      mockPointsModel.findByIdAndUpdate.mockReturnValue({
        exec: jest.fn().mockResolvedValue(conjuntoPontos)
      });

      const resultado = await service.update(pontoId.toString(), updatePointDtos);

      expect(resultado).toEqual(conjuntoPontos);
      expect(mockPointsModel.findByIdAndUpdate).toHaveBeenCalledWith(
        pontoId.toString(),
        {
          pontos: expect.arrayContaining([
            expect.objectContaining({
              id: expect.any(Types.ObjectId),
              x: 15,
              y: 25
            })
          ])
        },
        { new: true }
      );
    });

    it('deve lançar NotFoundException quando pontos não encontrados para atualização', async () => {
      mockPointsModel.findByIdAndUpdate.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null)
      });

      await expect(service.update(pontoId.toString(), [])).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('deve deletar pontos com sucesso', async () => {
      mockPointsModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 1 })
      });

      await service.delete(pontoId.toString());

      expect(mockPointsModel.deleteOne).toHaveBeenCalledWith({ _id: pontoId.toString() });
    });

    it('deve lançar NotFoundException quando pontos não encontrados para deleção', async () => {
      mockPointsModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 0 })
      });

      await expect(service.delete(pontoId.toString())).rejects.toThrow(NotFoundException);
    });
  });
});