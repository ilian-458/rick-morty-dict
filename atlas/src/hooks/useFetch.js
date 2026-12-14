import { useCallback, useEffect, useState } from 'react';

// 3 états (loading / error / success) pour un appel unique.
// L'état "loading" est dérivé : si le résultat stocké ne correspond pas à la requête courante.
export function useFetch(fetcher, deps) {
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${JSON.stringify(deps)}#${attempt}`;
  const [result, setResult] = useState({ key: null });

  useEffect(() => {
    let ignore = false;
    fetcher().then(
      (data) => { if (!ignore) setResult({ key: requestKey, status: 'success', data, error: null }); },
      (error) => { if (!ignore) setResult({ key: requestKey, status: 'error', data: null, error }); },
    );
    return () => { ignore = true; };
    // fetcher change à chaque rendu ; la requête est identifiée par requestKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (result.key !== requestKey) return { status: 'loading', data: null, error: null, retry };
  return { status: result.status, data: result.data, error: result.error, retry };
}
