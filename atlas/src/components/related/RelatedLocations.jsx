import { useId } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getManyByUrls, idFromUrl } from '../../services/api';
import AsyncState from '../AsyncState';
import CardGrid from '../CardGrid/CardGrid';
import EmptyState from '../EmptyState';
import LocationCard from '../cards/LocationCard';
import './related.css';

export default function RelatedLocations({ origin, location }) {
  const titleId = useId();
  const urls = [origin.url, location.url];
  const { status, data, error, retry } = useFetch(() => getManyByUrls('location', urls), [urls.join(',')]);

  const tagsFor = (id) => [
    origin.url && idFromUrl(origin.url) === id && 'Origine',
    location.url && idFromUrl(location.url) === id && 'Lieu actuel',
  ].filter(Boolean);

  const unknown = [
    !origin.url && `Origine : ${origin.name}`,
    !location.url && `Lieu actuel : ${location.name}`,
  ].filter(Boolean);

  return (
    <section className="related" aria-labelledby={titleId}>
      <h2 id={titleId} className="related-title">Lieux</h2>
      {unknown.length > 0 && <p className="related-note">{unknown.join(' · ')}</p>}
      {urls.some(Boolean) ? (
        <AsyncState status={status} error={error} onRetry={retry} skeletonCount={2}>
          <CardGrid items={data ?? []} renderItem={(l) => <LocationCard {...l} tags={tagsFor(l.id)} headingLevel={3} />} />
        </AsyncState>
      ) : (
        <EmptyState>Aucun lieu connu pour ce personnage.</EmptyState>
      )}
    </section>
  );
}
