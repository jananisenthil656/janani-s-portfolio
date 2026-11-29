import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import TimelineItem from './TimelineItem.jsx';
import { experiences } from '../data/portfolio.js';

export default function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Internships" />
      <ol className="timeline">
        {experiences.map((x) => (
          <TimelineItem key={x.id} title={x.role} subtitle={x.org} period={x.duration} points={x.points} link={x.link} image={x.image} />
        ))}
      </ol>
    </Section>
  );
}
