import { useLoaderData } from 'react-router-dom';
import { CharacterCatalog } from '@/features/character/catalog';
import { type CharacterPage } from '@/utils/character-api';

interface CharacterListRouteData {
  page: CharacterPage;
}

export function CharacterListPage() {
  const { page } = useLoaderData() as CharacterListRouteData;

  return <CharacterCatalog page={page} />;
}
