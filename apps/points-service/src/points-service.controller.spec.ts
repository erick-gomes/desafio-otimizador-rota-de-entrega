import { Test, TestingModule } from '@nestjs/testing';
import { PointsServiceController } from './points-service.controller';
import { PointsServiceService } from './points-service.service';

describe('PointsServiceController', () => {
  let pointsServiceController: PointsServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PointsServiceController],
      providers: [PointsServiceService],
    }).compile();

    pointsServiceController = app.get<PointsServiceController>(PointsServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(pointsServiceController.getHello()).toBe('Hello World!');
    });
  });
});
