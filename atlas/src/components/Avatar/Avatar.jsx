import { useState } from 'react';
import './Avatar.css';

export default function Avatar({ src, alt = '', className = '', lazy = true }) {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  if (failed) {
    return (
      <div className={`${className} avatar-error`} role="alert">
        <p>Image non chargée.</p>
        <p className="avatar-error-hint">Trop de requêtes ou connexion perdue.</p>
        <button
          type="button"
          className="btn avatar-retry"
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={attempt === 0 ? src : `${src}?retry=${attempt}`}
      alt={alt}
      width="300"
      height="300"
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
