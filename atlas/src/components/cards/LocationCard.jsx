import { Link } from 'react-router-dom';
import './cards.css';

export default function LocationCard({ id, name, type, dimension, residents, tags = [], headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card">
      {tags.length > 0 && (
        <p className="card-tags">{tags.map((tag) => <span key={tag} className="card-tag">{tag}</span>)}</p>
      )}
      <p className="card-kicker">{type || 'Type inconnu'}</p>
      <Heading className="card-title">
        <Link to={`/locations/${id}`} className="card-link">{name}</Link>
      </Heading>
      <p className="card-meta">{dimension}</p>
      <p className="card-meta">{residents.length} résidents</p>
    </article>
  );
}
