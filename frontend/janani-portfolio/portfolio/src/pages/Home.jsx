import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import SkillsSection from '../components/SkillsSection.jsx';
import CertificationSection from '../components/CertificationSection.jsx';
import ProjectsSection from '../components/ProjectsSection.jsx';
import EducationSection from '../components/EducationSection.jsx';
import ExperienceSection from '../components/ExperienceSection.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SkillsSection />
      <ExperienceSection />
      <CertificationSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
