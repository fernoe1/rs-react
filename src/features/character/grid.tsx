import { Link, useLocation } from 'react-router-dom';
import { type Character } from '@/utils/character-api';

interface CharacterGridProps {
  characters: Character[];
}

export function CharacterGrid({ characters }: CharacterGridProps) {
  const location = useLocation();

  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <Link to={`/character/${character.id}${location.search}`}>
            <img src={character.image} alt="" />
            <span>{character.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
