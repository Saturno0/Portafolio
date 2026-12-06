import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutExperience } from './components/AboutExperience';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsEducation } from './components/SkillsEducation';
import { ContactFooter } from './components/ContactFooter';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutExperience />
        <ProjectsSection />
        <SkillsEducation />
        <ContactFooter />
      </main>
    </>
  );
}

export default App;
