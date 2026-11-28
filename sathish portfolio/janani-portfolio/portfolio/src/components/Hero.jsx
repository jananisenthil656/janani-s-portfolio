import { profile } from '../data/portfolio.js';
import photo from '../assets/images/janani.jpg';
import Icon from './Icon.jsx';

export default function Hero() {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 className="hero-in" style={{ '--d': '0ms' }}>Hi, I’m <span>{profile.name}</span></h1>
          <p className="hero-lead hero-in" style={{ '--d': '80ms' }}>{profile.summary}</p>
          <p className="hero-meta hero-in" style={{ '--d': '240ms' }}>{profile.location} · B.E. Aeronautical Engineering, CGPA 8.13</p>
          <div className="hero-actions hero-in" style={{ '--d': '320ms' }}>
            <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="View resume (opens PDF in a new tab)">View Resume</a>
            <a className="btn btn-ghost" href={profile.resume} download={profile.resumeFileName} aria-label="Download resume as PDF"><Icon name="download" size={18} /> Download</a>
            <a className="btn btn-ghost" href="#contact" onClick={(e) => go(e, 'contact')}>Contact Me</a>
          </div>
        </div>
        <figure className="hero-photo hero-in" style={{ '--d': '200ms' }}>
          <img src={photo} alt={`Portrait of ${profile.name}`} width="1000" height="1043" fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}
