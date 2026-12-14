import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hydrate, reducer, type SavedLocation } from '@/features/weather/reducer';
import { useLocalStorage } from '@/features/weather/useLocalStorage';
import { formatTemp } from '@/lib/utils';
import Weather from '@/pages/weather';

const item: SavedLocation = {
  id: '1',
  name: 'Astana',
  latitude: 51,
  longitude: 71,
  units: 'metric',
  status: 'idle',
};

const json = (body: unknown, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) });

const fetchMock = vi.fn();

const respond = (url: string) =>
  url.includes('geocoding')
    ? json({ results: [{ name: 'Astana', latitude: 51, longitude: 71 }] })
    : json({ current: { temperature_2m: 10, weather_code: 0 } });

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockReset().mockImplementation(respond);
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function search() {
  const user = userEvent.setup();
  const view = render(<Weather />);

  await user.type(screen.getByLabelText('City'), 'Astana');
  await user.click(screen.getByText('Search'));

  return { user, ...view };
}

describe('logic', () => {
  it('converts units', () => {
    expect(formatTemp(10, 'metric')).toBe('10 °C');
    expect(formatTemp(10, 'imperial')).toBe('50 °F');
  });

  it('runs the item lifecycle', () => {
    let list = reducer([], { type: 'add', location: item });

    expect(reducer(list, { type: 'add', location: item })).toHaveLength(1);

    list = reducer(list, { type: 'refetch', id: '1' });

    expect(list[0].status).toBe('loading');

    const weather = { tempC: 1, code: 0, fetchedAt: 0 };

    expect(reducer(list, { type: 'success', id: '1', weather })[0].status).toBe('success');
    expect(reducer(list, { type: 'error', id: '1', error: 'x' })[0].status).toBe('error');
    expect(reducer(list, { type: 'remove', id: '1' })).toEqual([]);
  });

  it('rejects bad stored data', () => {
    expect(hydrate('junk')).toEqual([]);

    expect(hydrate([null, { ...item, status: 'loading' }])).toEqual([
      { ...item, error: undefined },
    ]);
  });

  it('persists and survives corrupt storage', () => {
    localStorage.setItem('k', '{');

    const { result } = renderHook(() => useLocalStorage('k', 1));

    expect(result.current[0]).toBe(1);

    act(() => result.current[1](2));

    expect(localStorage.getItem('k')).toBe('2');
  });
});

describe('dashboard', () => {
  it('searches, saves, refetches and removes', async () => {
    const { user } = await search();

    await user.click(await screen.findByText('Save location'));
    await user.click(screen.getByLabelText('Refetch Astana'));

    expect(fetchMock).toHaveBeenCalledTimes(3);

    await user.click(screen.getByLabelText('Remove Astana'));
    expect(screen.queryByLabelText('Remove Astana')).toBeNull();
  });

  it('aborts the request on unmount', async () => {
    fetchMock.mockImplementation(() => new Promise(() => {}));

    const { unmount } = await search();

    unmount();

    expect(fetchMock.mock.calls[0][1].signal.aborted).toBe(true);
  });

  it.each([
    [() => json({}), 'City not found'],
    [() => json({}, false), 'unavailable'],
    [() => Promise.reject(new TypeError()), 'Network problem'],
  ])('shows errors', async (response, message) => {
    fetchMock.mockImplementation(response);
    await search();
    expect((await screen.findByRole('alert')).textContent).toContain(message);
  });

  it('shows the fallback and recovers', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();

    render(<Weather />);

    await user.click(screen.getByText('Trigger test error'));
    expect(log).toHaveBeenCalled();

    await user.click(screen.getByText('Try again'));
    expect(screen.getByLabelText('City')).toBeTruthy();
  });
});
