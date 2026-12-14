import { useEffect, type Dispatch } from 'react';
import { fetchCurrent } from '@/lib/api';
import { formatTemp } from '@/lib/utils';
import { Button } from '@/ui/Button';
import { Spinner } from '@/ui/Spinner';
import type { Action, SavedLocation } from '@/features/weather/reducer';

export function SavedItem({ item, dispatch }: { item: SavedLocation; dispatch: Dispatch<Action> }) {
  const { id, name, latitude, longitude, status } = item;

  useEffect(() => {
    if (status !== 'loading') return;

    const controller = new AbortController();

    fetchCurrent({ name, latitude, longitude }, controller.signal).then(
      (weather) => {
        if (!controller.signal.aborted) dispatch({ type: 'success', id, weather });
      },
      (e: Error) => {
        if (!controller.signal.aborted) dispatch({ type: 'error', id, error: e.message });
      },
    );

    return () => controller.abort();
  }, [id, name, latitude, longitude, status, dispatch]);

  return (
    <li>
      <span>
        {name}
        {item.weather && `: ${formatTemp(item.weather.tempC, item.units)}`}
      </span>
      {status === 'loading' && <Spinner />}
      <Button
        disabled={status === 'loading'}
        onClick={() => dispatch({ type: 'refetch', id })}
        aria-label={`Refetch ${name}`}
      >
        Refetch
      </Button>
      <Button onClick={() => dispatch({ type: 'remove', id })} aria-label={`Remove ${name}`}>
        Remove
      </Button>
      {item.error && <p role="alert">{item.error}</p>}
    </li>
  );
}
