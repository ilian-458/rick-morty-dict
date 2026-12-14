import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import EpisodesPage from './pages/EpisodesPage/EpisodesPage';
import EpisodeDetailPage from './pages/EpisodeDetailPage/EpisodeDetailPage';
import CharactersPage from './pages/CharactersPage/CharactersPage';
import CharacterDetailPage from './pages/CharacterDetailPage/CharacterDetailPage';
import LocationsPage from './pages/LocationsPage/LocationsPage';
import LocationDetailPage from './pages/LocationDetailPage/LocationDetailPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/episodes" replace />} />
          <Route path="episodes" element={<EpisodesPage />} />
          <Route path="episodes/:id" element={<EpisodeDetailPage />} />
          <Route path="characters" element={<CharactersPage />} />
          <Route path="characters/:id" element={<CharacterDetailPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="locations/:id" element={<LocationDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
