import './FilterBar.css';

export default function FilterBar({ label, children }) {
  return (
    <form role="search" aria-label={label} className="filter-bar" onSubmit={(e) => e.preventDefault()}>
      {children}
    </form>
  );
}
