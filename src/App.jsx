import React from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Skills } from './components/Skills.jsx';
import { Projects } from './components/Projects.jsx';
import { FinalYearProject } from './components/FinalYearProject.jsx';
import { Publications } from './components/Publications.jsx';
import { ArchitectureVisualizer } from './components/ArchitectureVisualizer.jsx';
import { Experience } from './components/Experience.jsx';
import { Certifications } from './components/Certifications.jsx';
import { Education } from './components/Education.jsx';
import { Achievements } from './components/Achievements.jsx';
import { ResumeSection } from './components/ResumeSection.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';

export function App() {
  return (
    <div className="min-h-screen bg-[#0B0D06] text-[#E2D2B8] selection:bg-[#B89B6F]/30 selection:text-[#E2D2B8]">
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Skills Section */}
        <Skills />

        {/* 4. Projects Section */}
        <Projects />

        {/* 5. Highlighted Final Year Research Project Section */}
        <FinalYearProject />

        {/* 6. Research & Publications Section */}
        <Publications />

        {/* 7. System Architecture & Workflows Section */}
        <ArchitectureVisualizer />

        {/* 8. Internships / Experience Section */}
        <Experience />

        {/* 9. Certifications & Accreditations Section */}
        <Certifications />

        {/* 10. Education Section */}
        <Education />

        {/* 12. Achievements & Hackathons Section */}
        <Achievements />

        {/* 13. Resume CTA Section */}
        <ResumeSection />

        {/* 14. Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
