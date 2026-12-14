import { Link } from 'react-router-dom';
import './cards.css';

export default function EpisodeCard({ id, name, episode, air_date, characters, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card">
      <p className="card-kicker mono">{episode}</p>
      <Heading className="card-title">
        <Link to={`/episodes/${id}`} className="card-link">{name}</Link>
      </Heading>
      <p className="card-meta">{air_date}</p>
      <p className="card-meta">{characters.length} personnages</p>
    </article>
  );
}
