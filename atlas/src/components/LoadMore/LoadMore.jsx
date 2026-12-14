import './LoadMore.css';

export default function LoadMore({ shown, total, hasMore, loading, error, onLoadMore }) {
  return (
    <div className="load-more">
      <p aria-live="polite" className="load-more-count">{shown} affichés sur {total}</p>
      {error && <p role="alert" className="load-more-error">{error.message ?? 'Impossible de charger la suite.'}</p>}
      {hasMore && (
        <button type="button" className="btn btn-primary" onClick={onLoadMore} disabled={loading} aria-busy={loading}>
          {loading ? 'Chargement…' : 'Voir plus'}
        </button>
      )}
    </div>
  );
}
