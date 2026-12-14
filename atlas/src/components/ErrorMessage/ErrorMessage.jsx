import './ErrorMessage.css';

const TITLES = { 429: 'Trop de requêtes', 0: 'Connexion perdue' };

export default function ErrorMessage({ error, onRetry }) {
  return (
    <div role="alert" className="error-message">
      <p className="error-message-title">{TITLES[error?.status] ?? "Le portail n'a pas pu s'ouvrir."}</p>
      <p>{error?.message ?? 'Erreur inconnue.'}</p>
      {onRetry && <button type="button" className="btn" onClick={onRetry}>Réessayer</button>}
    </div>
  );
}
