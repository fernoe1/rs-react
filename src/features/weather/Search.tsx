import { useEffect, useState, type SyntheticEvent } from 'react';
import { fetchCurrent, findCity } from '@/lib/api';
import { formatTemp, type Units } from '@/lib/utils';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Spinner } from '@/ui/Spinner';
import type { SavedLocation } from '@/features/weather/reducer';

interface Request {
  city: string;
  units: Units;
}

interface Result {
  request: Request;
  location?: SavedLocation;
  error?: string;
}

export function Search({ onSave }: { onSave: (l: SavedLocation) => void }) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [request, setRequest] = useState<Request | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const loading = request !== null && result?.request !== request;

  useEffect(() => {
    if (!request) return;

    const controller = new AbortController();
    const { signal } = controller;

    (async () => {
      try {
        const place = await findCity(request.city, signal);
        const weather = await fetchCurrent(place, signal);

        if (!signal.aborted)
          setResult({
            request,
            location: {
              ...place,
              id: crypto.randomUUID(),
              units: request.units,
              weather,
              status: 'success',
            },
          });
      } catch (e) {
        if (!signal.aborted) setResult({ request, error: (e as Error).message });
      }
    })();

    return () => controller.abort();
  }, [request]);

  function submit(e: SyntheticEvent) {
    e.preventDefault();

    const name = city.trim();

    if (!name || (loading && request?.city === name && request.units === units)) return;

    setRequest({ city: name, units });
  }

  const found = loading ? undefined : result?.location;

  return (
    <>
      <section aria-label="Search">
        <form onSubmit={submit}>
          <Input
            aria-label="City"
            placeholder="City name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <select
            aria-label="Units"
            value={units}
            onChange={(e) => setUnits(e.target.value as Units)}
          >
            <option value="metric">metric</option>
            <option value="imperial">imperial</option>
          </select>
          <Button type="submit">Search</Button>
        </form>
      </section>
      <section aria-label="Result">
        {loading && <Spinner />}
        {!loading && result?.error && <p role="alert">{result.error}</p>}
        {found?.weather && (
          <p className="row">
            {found.name}: {formatTemp(found.weather.tempC, found.units)}
            <Button onClick={() => onSave(found)}>Save location</Button>
          </p>
        )}
      </section>
    </>
  );
}
