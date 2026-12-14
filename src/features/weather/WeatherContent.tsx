import { useEffect, useReducer, useState } from 'react';
import { Button } from '@/ui/Button';
import { hydrate, reducer } from '@/features/weather/reducer';
import { SavedItem } from '@/features/weather/SavedItem';
import { Search } from '@/features/weather/Search';
import { useLocalStorage } from '@/features/weather/useLocalStorage';

export function WeatherContent() {
  const [stored, setStored] = useLocalStorage<unknown>('saved-locations', []);
  const [list, dispatch] = useReducer(reducer, stored, hydrate);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setStored(list);
  }, [list, setStored]);

  if (broken) throw new Error('Test error from the demo button');

  return (
    <>
      <Search onSave={(location) => dispatch({ type: 'add', location })} />
      <h2>Saved locations</h2>
      {list.length === 0 && <p>Search for a city, then save it here.</p>}
      <ul>
        {list.map((item) => (
          <SavedItem key={item.id} item={item} dispatch={dispatch} />
        ))}
      </ul>
      <Button onClick={() => setBroken(true)}>Trigger test error</Button>
    </>
  );
}
