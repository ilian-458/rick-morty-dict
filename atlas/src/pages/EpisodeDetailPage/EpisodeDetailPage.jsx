import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { ApiError, getOne } from '../../services/api';
import AsyncState from '../../components/AsyncState/AsyncState';
import DetailHero from '../../components/DetailHero/DetailHero';
import NotFound from '../../components/NotFound/NotFound';
import RelatedCharacters from '../../components/related/RelatedCharacters';

export default function EpisodeDetailPage() {
  const { id } = useParams();
  const { status, data: episode, error, retry } = useFetch(
    () => (/^[1-9]\d*$/.test(id) ? getOne('episode', id) : Promise.reject(new ApiError(404, 'Identifiant invalide'))),
    [id],
  );

  if (status === 'error' && error.status === 404) {
    return (
      <NotFound title="Épisode introuvable" message={`Aucun épisode ne porte l'identifiant « ${id} ».`}
        to="/episodes" linkLabel="Retour aux épisodes" />
    );
  }

  return (
    <>
      <Link to="/episodes" className="back-link">← Tous les épisodes</Link>
      <AsyncState status={status} error={error} onRetry={retry} skeletonCount={1}>
        {episode && (
          <>
            <title>{`${episode.name} · FanBase`}</title>
            <DetailHero
              kicker={episode.episode}
              title={episode.name}
              facts={[
                { label: 'Code', value: episode.episode },
                { label: 'Diffusion', value: episode.air_date },
                { label: 'Personnages', value: episode.characters.length },
              ]}
            />
            <RelatedCharacters title="Personnages de l'épisode" urls={episode.characters}
              emptyText="Aucun personnage référencé." />
          </>
        )}
      </AsyncState>
    </>
  );
}
