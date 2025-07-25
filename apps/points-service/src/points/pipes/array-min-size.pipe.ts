import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ArrayMinSizePipe implements PipeTransform {
  constructor(private readonly minSize: number) {}

  transform(value: any[]) {
    if (!Array.isArray(value) || value.length < this.minSize) {
      throw new BadRequestException(`Array deve ter pelo menos ${this.minSize} elemento(s)`);
    }
    return value;
  }
}