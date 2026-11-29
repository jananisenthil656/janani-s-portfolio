import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import { profile, education } from '../data/portfolio.js';

export default function About() {
  const current = education[0];
  return (
    <Section id="about">
      <div className="about-grid">
        <div className="about-card-wrapper">
          <aside className="about-card" aria-label="Quick facts">
            <dl>
              <div><dt>Studying</dt><dd>{current.degree}</dd></div>
              <div><dt>College</dt><dd>{current.institution}</dd></div>
              <div><dt>CGPA</dt><dd>{current.detail.replace('CGPA: ', '')}</dd></div>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Languages</dt><dd>{profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd></div>
            </dl>
          </aside>
        </div>
        <div className="about-text">
          <SectionHeading eyebrow="About" title="Designing for flight, one detail at a time" />
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <h3>Career interests</h3>
          <ul className="chips">
            {profile.interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}
