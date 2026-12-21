import { useEffect, useState, type SyntheticEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { type CharacterPage } from '@/utils/character-api';
import { CharacterGrid } from '@/features/character/grid';
import { CharacterPagination } from '@/features/character/pagination';
import { CharacterSearch } from '@/features/character/search';

interface CharacterCatalogProps {
  page: CharacterPage;
}

export function CharacterCatalog({ page }: CharacterCatalogProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const currentPage = Number(searchParams.get('page') ?? '1');

  useEffect(() => {
    if (!searchParams.has('page')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  function submitSearch(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextParams = new URLSearchParams(searchParams);

    if (search.trim()) {
      nextParams.set('search', search.trim());
    } else {
      nextParams.delete('search');
    }

    nextParams.set('page', '1');
    setSearchParams(nextParams);
  }

  function changePage(nextPage: number) {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.set('page', String(nextPage));
    setSearchParams(nextParams);
  }

  return (
    <section>
      <h1>Character Catalog</h1>
      <CharacterSearch value={search} onChange={setSearch} onSubmit={submitSearch} />
      <CharacterGrid characters={page.results} />
      <CharacterPagination
        currentPage={currentPage}
        pages={page.info.pages}
        onChange={changePage}
      />
    </section>
  );
}
