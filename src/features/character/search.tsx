import { type FormEvent } from 'react';

interface CharacterSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CharacterSearch({ value, onChange, onSubmit }: CharacterSearchProps) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="character-search">Search characters</label>
      <input
        id="character-search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
