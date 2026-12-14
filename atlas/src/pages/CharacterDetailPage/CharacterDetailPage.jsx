import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { ApiError, getOne } from '../../services/api';
import AsyncState from '../../components/AsyncState/AsyncState';
import DetailHero from '../../components/DetailHero/DetailHero';
import NotFound from '../../components/NotFound/NotFound';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import RelatedLocations from '../../components/related/RelatedLocations';
import RelatedEpisodes from '../../components/related/RelatedEpisodes';

export default function CharacterDetailPage() {
  const { id } = useParams();
  const { status, data: character, error, retry } = useFetch(
    () => (/^[1-9]\d*$/.test(id) ? getOne('character', id) : Promise.reject(new ApiError(404, 'Identifiant invalide'))),
    [id],
  );

  if (status === 'error' && error.status === 404) {
    return (
      <NotFound title="Personnage introuvable" message={`Aucun personnage ne porte l'identifiant « ${id} ».`}
        to="/characters" linkLabel="Retour aux personnages" />
    );
  }

  return (
    <>
      <Link to="/characters" className="back-link">← Tous les personnages</Link>
      <AsyncState status={status} error={error} onRetry={retry} skeletonCount={1}>
        {character && (
          <>
            <title>{`${character.name} · FanBase`}</title>
            <DetailHero
              kicker={character.species}
              title={character.name}
              image={character.image}
              imageAlt={`Portrait de ${character.name}`}
              facts={[
                { label: 'Statut', value: <StatusBadge status={character.status} /> },
                { label: 'Espèce', value: character.species },
                { label: 'Type', value: character.type || '—' },
                { label: 'Genre', value: character.gender },
                { label: 'Origine', value: character.origin.name },
                { label: 'Lieu actuel', value: character.location.name },
              ]}
            />
            <RelatedLocations origin={character.origin} location={character.location} />
            <RelatedEpisodes urls={character.episode} />
          </>
        )}
      </AsyncState>
    </>
  );
}
