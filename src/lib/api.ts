export interface Place {
  name: string;
  latitude: number;
  longitude: number;
}

export interface Current {
  tempC: number;
  code: number;
  fetchedAt: number;
}

async function getJson(url: string, signal: AbortSignal) {
  let res: Response;

  try {
    res = await fetch(url, { signal });
  } catch (e) {
    if (signal.aborted) throw e;

    throw new Error('Network problem. Check your connection and try again.', { cause: e });
  }

  if (!res.ok) throw new Error('The weather service is unavailable. Try again later.');

  return res.json();
}

export async function findCity(city: string, signal: AbortSignal): Promise<Place> {
  const data = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`,
    signal,
  );

  const hit = data.results?.[0];

  if (!hit) throw new Error('City not found. Check the spelling.');

  return { name: hit.name, latitude: hit.latitude, longitude: hit.longitude };
}

export async function fetchCurrent(
  { latitude, longitude }: Place,
  signal: AbortSignal,
): Promise<Current> {
  const data = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`,
    signal,
  );

  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
