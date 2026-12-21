import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HttpResponse, http } from 'msw';
import { setupServer } from 'msw/node';
import { getCharacter, getCharacterPage } from '@/utils/character-api';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.jpg',
};

const server = setupServer(
  http.get('https://rickandmortyapi.com/api/character', ({ request }) => {
    const params = new URL(request.url).searchParams;

    if (params.get('name') === 'nobody') {

      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({
      info: { count: 2, pages: 2, next: null, prev: null },
      results: [{ ...rick, name: params.get('page') === '2' ? 'Morty Smith' : rick.name }],
    });
  }),

  http.get('https://rickandmortyapi.com/api/character/1', () => HttpResponse.json(rick)),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

async function renderAt(url: string) {
  window.history.pushState({}, '', url);
  vi.resetModules();
  const { App } = await import('./App');

  render(<App />);
}

describe('app test', () => {
  it('adds the page number and moves between pages', async () => {
    await renderAt('/');

    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    expect(window.location.search).toBe('?page=1');
  });

  it('searches, shows an empty state and clears the search', async () => {
    await renderAt('/?page=1');

    const input = await screen.findByLabelText('Search characters');

    await userEvent.type(input, 'nobody');

    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('No characters found.')).toBeInTheDocument();

    await userEvent.clear(input);

    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    expect(window.location.search).toBe('?page=1');
  });

  it('closes the detail view', async () => {
    await renderAt('/character/1?page=1');

    await userEvent.click(await screen.findByRole('link', { name: 'Close' }));

    await vi.waitFor(() => {

      expect(screen.queryByText('Male')).not.toBeInTheDocument();
    });

    expect(window.location.pathname).toBe('/');
  });

  it.each([
    ['/about', 'About'],
    ['/no-such-page', '404 Page not found'],
  ])('renders %s', async (url, heading) => {
    await renderAt(url);

    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
  });
});

describe('character API', () => {
  it('throws when a request fails', async () => {
    server.use(
      http.get('https://rickandmortyapi.com/api/*', () => new HttpResponse(null, { status: 500 })),
    );

    await expect(getCharacterPage(1, '')).rejects.toThrow('500');
    
    await expect(getCharacter('1')).rejects.toThrow('500');
  });
});
