import { Outlet } from 'react-router-dom';
import NavBar from '../NavBar/NavBar';

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Aller au contenu</a>
      <NavBar />
      <main id="main" className="container">
        <Outlet />
      </main>
      <footer className="footer">Données : rickandmortyapi.com · Projet FanBase</footer>
    </>
  );
}
