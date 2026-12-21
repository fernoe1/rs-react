import { type LoaderFunctionArgs } from 'react-router-dom';
import { getCharacter, getCharacterPage } from '@/utils/character-api';

function getPageState(request: Request) {
  const url = new URL(request.url);
  const rawPage = Number(url.searchParams.get('page') ?? '1');
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const search = url.searchParams.get('search') ?? '';

  return { page, search };
}

export async function characterListLoader({ request }: LoaderFunctionArgs) {
  const { page, search } = getPageState(request);

  return { page: await getCharacterPage(page, search) };
}

export async function characterDetailLoader({ request, params }: LoaderFunctionArgs) {
  const { page, search } = getPageState(request);

  const [characterPage, detail] = await Promise.all([
    getCharacterPage(page, search),
    getCharacter(params.id ?? ''),
  ]);

  return { page: characterPage, detail };
}
