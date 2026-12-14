import { useState } from 'react';
import { usePaginatedList } from '../../hooks/usePaginatedList';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import PageHeader from '../../components/PageHeader/PageHeader';
import FilterBar from '../../components/FilterBar/FilterBar';
import SearchBar from '../../components/SearchBar';
import SelectFilter from '../../components/SelectFilter';
import AsyncState from '../../components/AsyncState';
import CardGrid from '../../components/CardGrid/CardGrid';
import EmptyState from '../../components/EmptyState';
import LoadMore from '../../components/LoadMore/LoadMore';
import EpisodeCard from '../../components/cards/EpisodeCard';

const SEASONS = [1, 2, 3, 4, 5].map((n) => ({ value: `S0${n}`, label: `Saison ${n}` }));

export default function EpisodesPage() {
  const [name, setName] = useState('');
  const [season, setSeason] = useState('');
  const debouncedName = useDebouncedValue(name);
  const list = usePaginatedList('episode', { name: debouncedName, episode: season });

  return (
    <>
      <title>Épisodes · FanBase</title>
      <PageHeader title="Épisodes" subtitle="Toutes les épisodes jusqu'à la S5" />
      <FilterBar label="Filtrer les épisodes">
        <SearchBar id="episode-name" label="Rechercher un épisode" value={name} onChange={setName} />
        <SelectFilter id="episode-season" label="Saison" allLabel="Toutes" value={season} onChange={setSeason} options={SEASONS} />
      </FilterBar>
      <AsyncState status={list.status} error={list.error} onRetry={list.retry}>
        {list.items.length === 0 ? (
          <EmptyState>Aucun épisode ne correspond à cette recherche.</EmptyState>
        ) : (
          <>
            <CardGrid items={list.items} renderItem={(ep) => <EpisodeCard {...ep} />} />
            <LoadMore shown={list.items.length} total={list.count} hasMore={list.hasMore}
              loading={list.loadingMore} error={list.moreError} onLoadMore={list.loadMore} />
          </>
        )}
      </AsyncState>
    </>
  );
}
