import { Link, useLocation, useParams } from 'react-router-dom';
import { type Character } from '@/utils/character-api';

interface CharacterDetailProps {
  character?: Character;
}

export function CharacterDetail({ character }: CharacterDetailProps) {
  const location = useLocation();
  const { id } = useParams();
  const closeUrl = `/${location.search}`;

  if (!character) {
    return (
      <section className="character-detail">
        <h2>Character {id}</h2>
        <Link to={closeUrl}>Close</Link>
      </section>
    );
  }

  return (
    <section className="character-detail">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <dl>
        <div>
          <dt>Status</dt>
          <dd>{character.status}</dd>
        </div>
        <div>
          <dt>Gender</dt>
          <dd>{character.gender}</dd>
        </div>
      </dl>
      <Link to={closeUrl}>Close</Link>
    </section>
  );
}
