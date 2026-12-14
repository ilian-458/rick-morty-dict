import './StatusBadge.css';

const LABELS = { Alive: 'Vivant', Dead: 'Mort', unknown: 'Inconnu' };

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{LABELS[status] ?? status}</span>;
}
