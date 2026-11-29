import Icon from './Icon.jsx';

export default function CertificationCard({ title, issuer, date, image, link, index = 0 }) {
  return (
    <article className="cert-card" style={{ '--float-delay': `${(index % 5) * -1.1}s` }}>
      <div className={`cert-thumb ${image ? '' : 'no-image'}`}>
        {image ? (
          <img src={image} alt={`Certificate: ${title}`} loading="lazy" decoding="async" />
        ) : (
          <Icon name="award" size={40} />
        )}
      </div>
      <div className="cert-body">
        <h3>{title}</h3>
        <p className="cert-issuer">{issuer}</p>
        <p className="cert-date">{date}</p>
        {link && (
          <a className="cert-link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${title}`}>
            View Certificate <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </article>
  );
}
