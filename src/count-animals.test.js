import { describe, it, expect } from 'vitest';
import { countAnimals } from './count-animals.js';

describe('countAnimals()', () => {
  // Escenario 1: Solo ovejas
  it('should return total sheep when the list contains only true values', async () => {
    const animals = [true, true, true];
    const result = await countAnimals(animals);
    expect(result).toBe('There are 3 sheep in total');
  });

  // Escenario 2: Solo lobos
  it('should return danger message when the list contains only false values', async () => {
    const animals = [false, false, false];
    const result = await countAnimals(animals);
    expect(result).toBe('UPS!!! A pack of hungry wolves');
  });

  // Escenario 3: Más ovejas que lobos
  it('should return escaped count when true values outnumber false values', async () => {
    const animals = [true, true, true, false];
    const result = await countAnimals(animals);
    expect(result).toBe('3 sheep escaped!!!');
  });

  // Escenario 4: Más o igual número de lobos que de ovejas.
  it('should return eaten message when false values are greater than or equal to true values', async () => {
    const animals = [false, false, true];
    const result = await countAnimals(animals);
    expect(result).toBe('UPS!!! Wolves ate all the sheep');
  });

  // Escenario 5: La entrada no es un array.
  it('should throw an error if the input argument is not an array', async () => {
    await expect(countAnimals('not an array')).rejects.toThrow(
      'Invalid input: list must contain only boolean values'
    );
  });

  // Escenario 6: El array contiene elementos no booleanos.
  it('should throw an error if the array contains non-boolean elements', async () => {
    const invalidAnimals = [true, false, 'sheep', 10];
    await expect(countAnimals(invalidAnimals)).rejects.toThrow(
      'Invalid input: list must contain only boolean values'
    );
  });
});