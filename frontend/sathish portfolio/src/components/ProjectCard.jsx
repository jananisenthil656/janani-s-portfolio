import Icon from './Icon.jsx';

export default function ProjectCard({ title, year, description, tech, github, demo }) {
  return (
    <article className="project-card">
      <p className="project-year">{year}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="chips small">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
      {(github || demo) && (
        <div className="project-links">
          {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub`}><Icon name="github" size={16} /> GitHub</a>}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${title} live demo`}><Icon name="external" size={16} /> Live demo</a>}
        </div>
      )}
    </article>
  );
}
