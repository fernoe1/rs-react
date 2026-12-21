export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

export interface CharacterPage {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export async function getCharacterPage(page: number, search: string): Promise<CharacterPage> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }

  const response = await fetch(`https://rickandmortyapi.com/api/character?${params.toString()}`);
  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }
  if (!response.ok) {
    throw new Error(`Character request failed with status ${response.status}`);
  }

  return (await response.json()) as CharacterPage;
}

export async function getCharacter(id: string): Promise<Character> {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${encodeURIComponent(id)}`,
  );
  if (!response.ok) {
    throw new Error(`Character request failed with status ${response.status}`);
  }

  return (await response.json()) as Character;
}
