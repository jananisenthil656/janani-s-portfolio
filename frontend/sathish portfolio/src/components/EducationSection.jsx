import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import TimelineItem from './TimelineItem.jsx';
import { education } from '../data/portfolio.js';

export default function EducationSection() {
  return (
    <Section id="education" className="section-tint">
      <SectionHeading eyebrow="Education" title="Academic background" />
      <ol className="timeline">
        {education.map((e) => (
          <TimelineItem key={e.id} title={e.degree} subtitle={e.institution} period={e.period} detail={e.detail.startsWith('CGPA') ? e.detail : `Score: ${e.detail}`} />
        ))}
      </ol>
    </Section>
  );
}
