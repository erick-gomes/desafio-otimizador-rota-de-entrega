import { Test, TestingModule } from '@nestjs/testing';
import { Types } from 'mongoose';
import { PointsMicroserviceController } from './points.microservice.controller';
import { PointsService } from './points.service';
import { CreatePontoDto } from './dto/create-ponto.dto';
import { PatchPontoDto } from './dto/patch-pontos.dto';

describe('PointsMicroserviceController', () => {
  let controller: PointsMicroserviceController;
  let service: PointsService;

  const validObjectId = new Types.ObjectId();
  const mockPoint = {
    _id: validObjectId,
    pontos: [
      { id: new Types.ObjectId(), x: 10, y: 20 },
      { id: new Types.ObjectId(), x: 30, y: 40 }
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
      controllers: [PointsMicroserviceController],
      providers: [
        {
          provide: PointsService,
          useValue: mockPointsService
        }
      ]
    }).compile();

    controller = module.get<PointsMicroserviceController>(PointsMicroserviceController);
    service = module.get<PointsService>(PointsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findById', () => {
    it('deve retornar pontos via TCP', async () => {
      mockPointsService.findById.mockResolvedValue(mockPoint);

      const result = await controller.findById(validObjectId.toString());

      expect(result).toEqual(mockPoint);
      expect(service.findById).toHaveBeenCalledWith(validObjectId.toString());
    });
  });

  describe('create', () => {
    it('deve criar pontos via TCP', async () => {
      const createPointDtos: CreatePontoDto[] = [
        { x: 10, y: 20 },
        { x: 30, y: 40 }
      ];

      mockPointsService.create.mockResolvedValue(mockPoint);

      const result = await controller.create(createPointDtos);

      expect(result).toEqual(mockPoint);
      expect(service.create).toHaveBeenCalledWith(createPointDtos);
    });
  });

  describe('update', () => {
    it('deve atualizar pontos via TCP', async () => {
      const pointId = new Types.ObjectId();
      const data = {
        id: validObjectId.toString(),
        points: [{ id: pointId.toString(), x: 15, y: 25 }] as PatchPontoDto[]
      };

      mockPointsService.update.mockResolvedValue(mockPoint);

      const result = await controller.update(data);

      expect(result).toEqual(mockPoint);
      expect(service.update).toHaveBeenCalledWith(validObjectId.toString(), data.points);
    });
  });

  describe('delete', () => {
    it('deve deletar pontos via TCP', async () => {
      mockPointsService.delete.mockResolvedValue(undefined);

      const result = await controller.delete(validObjectId.toString());

      expect(result).toBeUndefined();
      expect(service.delete).toHaveBeenCalledWith(validObjectId.toString());
    });
  });
});