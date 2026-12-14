import type { Current, Place } from '@/lib/api';
import type { Units } from '@/lib/utils';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation extends Place {
  id: string;
  units: Units;
  weather?: Current;
  status: Status;
  error?: string;
}

export type Action =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove' | 'refetch'; id: string }
  | { type: 'success'; id: string; weather: Current }
  | { type: 'error'; id: string; error: string };

export function reducer(list: SavedLocation[], action: Action): SavedLocation[] {
  if (action.type === 'add') {
    const n = action.location;

    const exists = list.some(
      (l) => l.latitude === n.latitude && l.longitude === n.longitude && l.units === n.units,
    );

    return exists ? list : [...list, n];
  }

  if (action.type === 'remove') {
    return list.filter((l) => l.id !== action.id);
  }

  return list.map((l) => {
    if (l.id !== action.id) return l;

    if (action.type === 'refetch') {
      return { ...l, status: 'loading', error: undefined };
    }

    if (action.type === 'success') {
      return {
        ...l,
        status: 'success',
        weather: action.weather,
        error: undefined,
      };
    }

    if (action.type === 'error') {
      return {
        ...l,
        status: 'error',
        error: action.error,
      };
    }

    return l;
  });
}

export function hydrate(stored: unknown): SavedLocation[] {
  if (!Array.isArray(stored)) return [];

  return stored
    .filter(
      (l) =>
        l &&
        typeof l.id === 'string' &&
        typeof l.name === 'string' &&
        Number.isFinite(l.latitude) &&
        Number.isFinite(l.longitude) &&
        (l.units === 'metric' || l.units === 'imperial') &&
        (!l.weather || Number.isFinite(l.weather.tempC)),
    )
    .map((l) => ({ ...l, status: l.weather ? 'success' : 'idle', error: undefined }));
}
