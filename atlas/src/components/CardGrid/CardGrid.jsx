import './CardGrid.css';

// La key est l'id de l'entité, jamais l'index
export default function CardGrid({ items, renderItem }) {
  return (
    <ul className="card-grid">
      {items.map((item) => <li key={item.id}>{renderItem(item)}</li>)}
    </ul>
  );
}
