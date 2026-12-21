import { useLoaderData } from 'react-router-dom';
import { CharacterCatalog } from '@/features/character/catalog';
import { CharacterDetail } from '@/features/character/detail';
import { type Character, type CharacterPage } from '@/utils/character-api';

interface CharacterDetailRouteData {
  page: CharacterPage;
  detail: Character;
}

export function CharacterDetailPage() {
  const { page, detail } = useLoaderData() as CharacterDetailRouteData;

  return (
    <div className="catalog-layout">
      <CharacterCatalog page={page} />
      <CharacterDetail character={detail} />
    </div>
  );
}
