import { Injectable } from '@nestjs/common';

@Injectable()
export class RouteOptimizationServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
