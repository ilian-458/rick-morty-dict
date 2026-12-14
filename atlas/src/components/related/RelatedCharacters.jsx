import { useId } from 'react';
import { useRelatedList } from '../../hooks/useRelatedList';
import AsyncState from '../AsyncState';
import CardGrid from '../CardGrid/CardGrid';
import EmptyState from '../EmptyState';
import LoadMore from '../LoadMore/LoadMore';
import CharacterCard from '../cards/CharacterCard';
import './related.css';

export default function RelatedCharacters({ title, urls, emptyText }) {
  const titleId = useId();
  const list = useRelatedList('character', urls);

  return (
    <section className="related" aria-labelledby={titleId}>
      <h2 id={titleId} className="related-title">
        {title} <span className="related-count">({urls.length})</span>
      </h2>
      {urls.length === 0 ? (
        <EmptyState>{emptyText}</EmptyState>
      ) : (
        <AsyncState status={list.status} error={list.error} onRetry={list.retry} skeletonCount={Math.min(urls.length, 12)}>
          <>
            <CardGrid items={list.items} renderItem={(c) => <CharacterCard {...c} headingLevel={3} />} />
            <LoadMore shown={list.items.length} total={list.count} hasMore={list.hasMore}
              loading={list.loadingMore} error={list.moreError} onLoadMore={list.loadMore} />
          </>
        </AsyncState>
      )}
    </section>
  );
}
