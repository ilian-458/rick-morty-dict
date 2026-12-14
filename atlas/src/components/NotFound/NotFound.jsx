import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound({ title, message, to, linkLabel }) {
  return (
    <section className="not-found">
      <title>{`${title} · FanBase`}</title>
      <p className="not-found-code mono">404</p>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to={to} className="btn btn-primary">{linkLabel}</Link>
    </section>
  );
}
