import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import SkillCard from './SkillCard.jsx';
import { skillCategories } from '../data/portfolio.js';

export default function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Skills" title="Tools and strengths" intro="Technical skills and areas of interest from my resume." />
      <div className="skills-grid">
        {skillCategories.map((c) => <SkillCard key={c.id} icon={c.icon} title={c.title} items={c.items} />)}
      </div>
    </Section>
  );
}
