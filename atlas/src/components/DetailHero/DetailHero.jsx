import Avatar from '../Avatar/Avatar';
import './DetailHero.css';

export default function DetailHero({ kicker, title, image, imageAlt = '', facts }) {
  return (
    <section className="detail-hero">
      {image && <Avatar className="detail-hero-image" src={image} alt={imageAlt} lazy={false} />}
      <div className="detail-hero-body">
        {kicker && <p className="detail-hero-kicker mono">{kicker}</p>}
        <h1 className="detail-hero-title">{title}</h1>
        <dl className="detail-hero-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
