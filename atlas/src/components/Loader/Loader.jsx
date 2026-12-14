import '../CardGrid/CardGrid.css';
import './Loader.css';

export default function Loader({ count = 8, label = 'Chargement…' }) {
  return (
    <div role="status">
      <span className="visually-hidden">{label}</span>
      <ul className="card-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <li key={i} className="skeleton-card" />)}
      </ul>
    </div>
  );
}
