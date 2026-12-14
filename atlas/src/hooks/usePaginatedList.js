import { useCallback, useEffect, useState } from 'react';
import { buildListUrl, getPage } from '../services/api';

// Charge la première page, puis "Voir plus" suit info.next et ajoute à la suite.
export function usePaginatedList(resource, filters) {
  const firstUrl = buildListUrl(resource, filters);
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${firstUrl}#${attempt}`;
  const [list, setList] = useState({ key: null });
  const [more, setMore] = useState({ key: null, loading: false, error: null });

  // Filtres changés => on repart de la page 1
  useEffect(() => {
    let ignore = false;
    getPage(firstUrl).then(
      (page) => {
        if (!ignore) {
          setList({ key: requestKey, status: 'success', items: page.results, next: page.info.next, count: page.info.count });
        }
      },
      (error) => { if (!ignore) setList({ key: requestKey, status: 'error', error }); },
    );
    return () => { ignore = true; };
  }, [firstUrl, requestKey]);

  const moreState = more.key === list.key ? more : { loading: false, error: null };

  const loadMore = useCallback(() => {
    if (!list.next || moreState.loading) return;
    const key = list.key;
    setMore({ key, loading: true, error: null });
    getPage(list.next).then(
      (page) => {
        // On ajoute à la suite, sauf si les filtres ont changé entre-temps
        setList((prev) => (prev.key !== key ? prev : {
          ...prev,
          items: [...prev.items, ...page.results],
          next: page.info.next,
        }));
        setMore({ key, loading: false, error: null });
      },
      (error) => setMore({ key, loading: false, error }),
    );
  }, [list.key, list.next, moreState.loading]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (list.key !== requestKey) {
    return { status: 'loading', error: null, items: [], count: 0, hasMore: false, loadingMore: false, moreError: null, loadMore, retry };
  }
  return {
    status: list.status,
    error: list.error ?? null,
    items: list.items ?? [],
    count: list.count ?? 0,
    hasMore: Boolean(list.next),
    loadingMore: moreState.loading,
    moreError: moreState.error,
    loadMore,
    retry,
  };
}
