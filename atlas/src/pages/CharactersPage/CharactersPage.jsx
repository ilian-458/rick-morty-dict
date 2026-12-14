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
import CharacterCard from '../../components/cards/CharacterCard';

const STATUSES = [
  { value: 'alive', label: 'Vivant' },
  { value: 'dead', label: 'Mort' },
  { value: 'unknown', label: 'Inconnu' },
];

const GENDERS = [
  { value: 'female', label: 'Femme' },
  { value: 'male', label: 'Homme' },
  { value: 'genderless', label: 'Sans genre' },
  { value: 'unknown', label: 'Inconnu' },
];

const SPECIES = ['Human', 'Alien', 'Humanoid', 'Robot', 'Animal', 'Mythological Creature', 'Poopybutthole', 'Cronenberg', 'Disease', 'unknown']
  .map((s) => ({ value: s, label: s }));

export default function CharactersPage() {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [gender, setGender] = useState('');
  const [species, setSpecies] = useState('');
  const debouncedName = useDebouncedValue(name);
  const list = usePaginatedList('character', { name: debouncedName, status, gender, species });

  return (
    <>
      <title>Personnages</title>
      <PageHeader title="Personnages" subtitle="Tous les personnages de rick & morty" />
      <FilterBar label="Filtrer les personnages">
        <SearchBar id="character-name" label="Rechercher un personnage" value={name} onChange={setName} />
        <SelectFilter id="character-status" label="Statut" value={status} onChange={setStatus} options={STATUSES} />
        <SelectFilter id="character-gender" label="Genre" value={gender} onChange={setGender} options={GENDERS} />
        <SelectFilter id="character-species" label="Espèce" allLabel="Toutes" value={species} onChange={setSpecies} options={SPECIES} />
      </FilterBar>
      <AsyncState status={list.status} error={list.error} onRetry={list.retry}>
        {list.items.length === 0 ? (
          <EmptyState>Aucun personnage ne correspond à ces critères.</EmptyState>
        ) : (
          <>
            <CardGrid items={list.items} renderItem={(c) => <CharacterCard {...c} />} />
            <LoadMore shown={list.items.length} total={list.count} hasMore={list.hasMore}
              loading={list.loadingMore} error={list.moreError} onLoadMore={list.loadMore} />
          </>
        )}
      </AsyncState>
    </>
  );
}
