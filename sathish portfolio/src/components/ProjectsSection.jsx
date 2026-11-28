import Section from './Section.jsx';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/portfolio.js';

export default function ProjectsSection() {
  return (
    <Section id="projects">
      <SectionHeading eyebrow="Projects" title="Academic projects" />
      <div className="projects-grid">
        {projects.map((p) => <ProjectCard key={p.id} {...p} />)}
      </div>
    </Section>
  );
}
