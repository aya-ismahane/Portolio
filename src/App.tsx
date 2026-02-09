import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { CaseStudy } from './components/CaseStudy';

export default function App() {
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handleViewCaseStudy = (projectId: string) => {
    setSelectedProject(projectId);
    setShowCaseStudy(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setShowCaseStudy(false);
    setSelectedProject(null);
  };

  if (showCaseStudy && selectedProject) {
    return <CaseStudy projectId={selectedProject} onBack={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Projects onViewCaseStudy={handleViewCaseStudy} />
      <Skills />
      <Contact />
    </div>
  );
}
