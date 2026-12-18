import { describe, expect, test } from '@jest/globals';
import { getPokemonById } from '../../src/js-foundation/06-promises';

describe('06-promises', () => {
  test('getPokemonById should return a valid pokemon', async () => {
    const pokemonId = 1;
    const pokemonName = await getPokemonById(pokemonId);

    expect(pokemonName).toBe('bulbasaur');
  });

  test('should return an error if pokemon does not exists', async () => {
    const id = 100000000;

    try {
      await getPokemonById(id);
    } catch (error: any) {
      expect(error.message).toBe(`Pokemon not found with id ${id}`);
    }
  });
});