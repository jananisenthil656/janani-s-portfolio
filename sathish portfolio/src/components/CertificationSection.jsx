import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import CertificationCarousel from './CertificationCarousel.jsx';
import { certifications } from '../data/portfolio.js';

export default function CertificationSection() {
  return (
    <Section id="certifications" className="section-tint">
      <SectionHeading eyebrow="Certifications" title="Certifications, workshops & co-curricular activities" intro="Scroll or use the arrows. Certificates with uploaded copies can be opened in full." />
      <CertificationCarousel items={certifications} />
    </Section>
  );
}
