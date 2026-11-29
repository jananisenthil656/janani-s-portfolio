import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import { profile, education } from '../data/portfolio.js';

export default function About() {
  const current = education[0];
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="Designing for flight, one detail at a time" />
      {/* Two‑column layout */}
      <div className="about-layout">
        {/* Left column – quick facts */}
        <div className="about-left">
          <dl className="about-facts">
            <div className="about-fact-group">
              <dt>Studying</dt>
              <dd>{current.degree}</dd>
            </div>
            <div className="about-fact-group">
              <dt>College</dt>
              <dd>{current.institution}</dd>
            </div>
            <div className="about-fact-group">
              <dt>CGPA</dt>
              <dd>{current.detail.replace('CGPA: ', '')}</dd>
            </div>
            <div className="about-fact-group">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="about-fact-group">
              <dt>Languages</dt>
              <dd>{profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
            </div>
          </dl>
        </div>
        {/* Right column – description & interests */}
        <div className="about-right">
          <div className="about-description">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="career-heading">Career interests</h3>
          <div className="career-interests">
            {profile.interests.map((i) => (
              <span key={i} className="interest-label">{i}</span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
