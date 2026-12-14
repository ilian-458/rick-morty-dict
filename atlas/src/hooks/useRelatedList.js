import { useCallback, useEffect, useState } from 'react';
import { getManyByUrls } from '../services/api';

// Pagine côté client une liste d'URLs (résidents, personnages d'un épisode, épisodes d'un perso) :
// on ne charge que `chunkSize` entités à la fois, ce qui limite aussi le nombre d'images téléchargées.
// Même forme de retour que usePaginatedList, pour réutiliser <LoadMore />.
export function useRelatedList(resource, urls, chunkSize = 12) {
  const allUrls = [...new Set(urls.filter(Boolean))];
  const urlsKey = allUrls.join(',');
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${resource}|${urlsKey}#${attempt}`;
  const [list, setList] = useState({ key: null });
  const [more, setMore] = useState({ key: null, loading: false, error: null });

  useEffect(() => {
    let ignore = false;
    const firstChunk = urlsKey ? urlsKey.split(',').slice(0, chunkSize) : [];
    getManyByUrls(resource, firstChunk).then(
      (items) => { if (!ignore) setList({ key: requestKey, status: 'success', items }); },
      (error) => { if (!ignore) setList({ key: requestKey, status: 'error', error }); },
    );
    return () => { ignore = true; };
  }, [resource, urlsKey, chunkSize, requestKey]);

  const moreState = more.key === list.key ? more : { loading: false, error: null };
  const loadedCount = list.items?.length ?? 0;
  const hasMore = list.status === 'success' && loadedCount < allUrls.length;

  const loadMore = useCallback(() => {
    if (!hasMore || moreState.loading) return;
    const key = list.key;
    const nextChunk = urlsKey.split(',').slice(loadedCount, loadedCount + chunkSize);
    setMore({ key, loading: true, error: null });
    getManyByUrls(resource, nextChunk).then(
      (items) => {
        setList((prev) => (prev.key !== key ? prev : { ...prev, items: [...prev.items, ...items] }));
        setMore({ key, loading: false, error: null });
      },
      (error) => setMore({ key, loading: false, error }),
    );
  }, [hasMore, moreState.loading, list.key, urlsKey, loadedCount, chunkSize, resource]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (list.key !== requestKey) {
    return { status: 'loading', error: null, items: [], count: allUrls.length, hasMore: false, loadingMore: false, moreError: null, loadMore, retry };
  }
  return {
    status: list.status,
    error: list.error ?? null,
    items: list.items ?? [],
    count: allUrls.length,
    hasMore,
    loadingMore: moreState.loading,
    moreError: moreState.error,
    loadMore,
    retry,
  };
}
