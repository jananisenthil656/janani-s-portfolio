import Icon from './Icon.jsx';

export default function SkillCard({ icon, title, items }) {
  return (
    <article className="skill-card">
      <span className="skill-icon"><Icon name={icon} size={24} /></span>
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>
  );
}
