import { Link, NavLink } from 'react-router-dom';
import './NavBar.css';

const LINKS = [
  { to: '/episodes', label: 'Épisodes' },
  { to: '/characters', label: 'Personnages' },
  { to: '/locations', label: 'Lieux' },
];

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/episodes" className="navbar-brand">
          FanBase <span className="navbar-brand-sub">Rick &amp; Morty</span>
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="navbar-links">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="navbar-link">{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
