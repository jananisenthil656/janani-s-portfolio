import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './components/About.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import CertificationSection from './components/CertificationSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import { Router, useRouter } from './router.jsx';

// One page per navbar item.
const routes = {
  '/': Home,
  '/about': About,
  '/skills': SkillsSection,
  '/experience': ExperienceSection,
  '/certifications': CertificationSection,
  '/projects': ProjectsSection,
  '/education': EducationSection,
  '/contact': ContactSection,
};

function Pages() {
  const { path, navigate } = useRouter();
  const known = path in routes;
  const Page = known ? routes[path] : Home;

  // Unknown URLs fall back to the Home page.
  useEffect(() => { if (!known) navigate('/', { replace: true }); }, [known, navigate]);

  return (
    <main className={path === '/' || !known ? '' : 'page'}>
      <Page key={path} />
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Pages />
      <Footer />
    </Router>
  );
}
