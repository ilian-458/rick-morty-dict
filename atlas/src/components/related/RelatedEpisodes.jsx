import { useId } from 'react';
import { useRelatedList } from '../../hooks/useRelatedList';
import AsyncState from '../AsyncState/AsyncState';
import CardGrid from '../CardGrid/CardGrid';
import EmptyState from '../EmptyState/EmptyState';
import LoadMore from '../LoadMore/LoadMore';
import EpisodeCard from '../cards/EpisodeCard';
import './related.css';

export default function RelatedEpisodes({ title = "Épisodes d'apparition", urls }) {
  const titleId = useId();
  const list = useRelatedList('episode', urls);

  return (
    <section className="related" aria-labelledby={titleId}>
      <h2 id={titleId} className="related-title">
        {title} <span className="related-count">({urls.length})</span>
      </h2>
      {urls.length === 0 ? (
        <EmptyState>Aucun épisode référencé.</EmptyState>
      ) : (
        <AsyncState status={list.status} error={list.error} onRetry={list.retry} skeletonCount={Math.min(urls.length, 12)}>
          <>
            <CardGrid items={list.items} renderItem={(e) => <EpisodeCard {...e} headingLevel={3} />} />
            <LoadMore shown={list.items.length} total={list.count} hasMore={list.hasMore}
              loading={list.loadingMore} error={list.moreError} onLoadMore={list.loadMore} />
          </>
        </AsyncState>
      )}
    </section>
  );
}
