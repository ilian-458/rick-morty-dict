import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { ApiError, getOne } from '../../services/api';
import AsyncState from '../../components/AsyncState/AsyncState';
import DetailHero from '../../components/DetailHero/DetailHero';
import NotFound from '../../components/NotFound/NotFound';
import RelatedCharacters from '../../components/related/RelatedCharacters';

export default function LocationDetailPage() {
  const { id } = useParams();
  const { status, data: location, error, retry } = useFetch(
    () => (/^[1-9]\d*$/.test(id) ? getOne('location', id) : Promise.reject(new ApiError(404, 'Identifiant invalide'))),
    [id],
  );

  if (status === 'error' && error.status === 404) {
    return (
      <NotFound title="Lieu introuvable" message={`Aucun lieu ne porte l'identifiant « ${id} ».`}
        to="/locations" linkLabel="Retour aux lieux" />
    );
  }

  return (
    <>
      <Link to="/locations" className="back-link">← Tous les lieux</Link>
      <AsyncState status={status} error={error} onRetry={retry} skeletonCount={1}>
        {location && (
          <>
            <title>{`${location.name} · FanBase`}</title>
            <DetailHero
              kicker={location.type || 'Type inconnu'}
              title={location.name}
              facts={[
                { label: 'Type', value: location.type || '—' },
                { label: 'Dimension', value: location.dimension },
                { label: 'Résidents', value: location.residents.length },
              ]}
            />
            <RelatedCharacters title="Résidents" urls={location.residents} emptyText="Personne n'habite ici." />
          </>
        )}
      </AsyncState>
    </>
  );
}
