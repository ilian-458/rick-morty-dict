import NotFound from '../../components/NotFound/NotFound';

export default function NotFoundPage() {
  return (
    <NotFound title="Page introuvable" message="Ce portail ne mène nulle part."
      to="/episodes" linkLabel="Retour aux épisodes" />
  );
}
