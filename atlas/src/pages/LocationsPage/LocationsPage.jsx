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
import LocationCard from '../../components/cards/LocationCard';

const TYPES = ['Planet', 'Space station', 'Microverse', 'Dimension', 'Cluster', 'Resort', 'Fantasy town', 'Dream', 'TV']
  .map((t) => ({ value: t, label: t }));

export default function LocationsPage() {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const debouncedName = useDebouncedValue(name);
  const list = usePaginatedList('location', { name: debouncedName, type });

  return (
    <>
      <title>Lieux · FanBase</title>
      <PageHeader title="Lieux" subtitle="Les différents lieux de rick & morty" />
      <FilterBar label="Filtrer les lieux">
        <SearchBar id="location-name" label="Rechercher un lieu" value={name} onChange={setName} />
        <SelectFilter id="location-type" label="Type" value={type} onChange={setType} options={TYPES} />
      </FilterBar>
      <AsyncState status={list.status} error={list.error} onRetry={list.retry}>
        {list.items.length === 0 ? (
          <EmptyState>Aucun lieu ne correspond à cette recherche.</EmptyState>
        ) : (
          <>
            <CardGrid items={list.items} renderItem={(l) => <LocationCard {...l} />} />
            <LoadMore shown={list.items.length} total={list.count} hasMore={list.hasMore}
              loading={list.loadingMore} error={list.moreError} onLoadMore={list.loadMore} />
          </>
        )}
      </AsyncState>
    </>
  );
}
