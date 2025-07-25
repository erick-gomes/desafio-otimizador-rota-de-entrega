import { Injectable } from '@nestjs/common';

@Injectable()
export class PointsServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
