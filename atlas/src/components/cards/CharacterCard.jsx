import { Link } from 'react-router-dom';
import StatusBadge from '../StatusBadge/StatusBadge';
import Avatar from '../Avatar/Avatar';
import './cards.css';

export default function CharacterCard({ id, name, image, status, species, location, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card">
      <Avatar className="card-image" src={image} />
      <Heading className="card-title">
        <Link to={`/characters/${id}`} className="card-link">{name}</Link>
      </Heading>
      <StatusBadge status={status} />
      <p className="card-meta">{species} · {location.name}</p>
    </article>
  );
}
