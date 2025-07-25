import { BadRequestException } from '@nestjs/common';
import { ArrayMinSizePipe } from './array-min-size.pipe';

describe('ArrayMinSizePipe', () => {
  let pipe: ArrayMinSizePipe;

  beforeEach(() => {
    pipe = new ArrayMinSizePipe(1);
  });

  describe('transform', () => {
    it('aceita array com pelo menos um ponto', () => {
      const pontos = [{ x: 10, y: 20 }];

      const resultado = pipe.transform(pontos);

      expect(resultado).toEqual(pontos);
    });

    it('rejeita array vazio', () => {
      expect(() => pipe.transform([])).toThrow(BadRequestException);
      expect(() => pipe.transform([])).toThrow('Array deve ter pelo menos 1 elemento(s)');
    });

    it('rejeita quando não é array', () => {
      expect(() => pipe.transform('texto' as any)).toThrow(BadRequestException);
    });

    it('funciona com vários pontos', () => {
      const rota = [
        { x: 10, y: 20 },
        { x: 30, y: 40 },
        { x: 50, y: 60 }
      ];

      expect(pipe.transform(rota)).toEqual(rota);
    });
  });
});