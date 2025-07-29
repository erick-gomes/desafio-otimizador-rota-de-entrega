import { Test, TestingModule } from '@nestjs/testing';
import { RouteOptimizationServiceController } from './route-optimization-service.controller';
import { RouteOptimizationServiceService } from './route-optimization-service.service';

describe('RouteOptimizationServiceController', () => {
  let routeOptimizationServiceController: RouteOptimizationServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [RouteOptimizationServiceController],
      providers: [RouteOptimizationServiceService],
    }).compile();

    routeOptimizationServiceController = app.get<RouteOptimizationServiceController>(RouteOptimizationServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(routeOptimizationServiceController.getHello()).toBe('Hello World!');
    });
  });
});
