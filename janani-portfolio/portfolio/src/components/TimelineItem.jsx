export default function TimelineItem({ title, subtitle, period, detail, points, link, image }) {
  return (
    <li className="timeline-item">
      <span className="timeline-dot" aria-hidden="true" />
      <div className="timeline-card">
        <p className="timeline-period">{period}</p>
        <h3>{title}</h3>
        <p className="timeline-sub">{subtitle}</p>
        {detail && <p className="timeline-detail">{detail}</p>}
        {points && <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {image && (
          <a className="timeline-cert" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open certificate: ${title}`}>
            <img src={image} alt={`Certificate: ${title}`} loading="lazy" decoding="async" />
          </a>
        )}
        {link && <a className="cert-link" href={link} target="_blank" rel="noopener noreferrer">View Certificate</a>}
      </div>
    </li>
  );
}
