import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';
import { profile } from '../data/portfolio.js';

export default function ContactSection() {
  const links = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/janani-senthil-443841300', href: profile.linkedin, external: true },
    profile.github && { icon: 'github', label: 'GitHub', value: profile.github.replace('https://github.com/', ''), href: profile.github, external: true },
  ].filter(Boolean);

  return (
    <Section id="contact">
      <SectionHeading eyebrow="Contact" title="Let’s connect" intro="I’m looking for an engineering internship in the aircraft and aerospace industry. If my work is a fit, I’d love to hear from you." />
      <ul className="contact-grid">
        {links.map((l) => (
          <li key={l.label}>
            <a className="contact-card" href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={`${l.label}: ${l.value}`}>
              <Icon name={l.icon} size={22} />
              <span><small>{l.label}</small>{l.value}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="btn btn-primary contact-cta" href={`mailto:${profile.email}?subject=Internship%20opportunity`}>Contact Me</a>
    </Section>
  );
}
