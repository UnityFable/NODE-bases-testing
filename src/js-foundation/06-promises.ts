import { httpClientPlugin } from '../plugins/http-client.plugin.ts';

export const getPokemonById = async (id: string | number): Promise<string> => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  try {
    const pokemon = await httpClientPlugin.get(url);
    return pokemon.name;
  } catch (error) {
    throw new Error(`Pokemon not found with id ${id}`);
  }
};