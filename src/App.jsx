import { portfolioData } from './data/portfolioData';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#17181b] text-[#f5f5f5]">
      <TopBar
        profile={portfolioData.profile}
        navLinks={portfolioData.navLinks}
      />
      <main>
        <Hero profile={portfolioData.profile} />
        <About
          profile={portfolioData.profile}
          aboutSkillGroups={portfolioData.aboutSkillGroups}
          education={portfolioData.education}
          memberships={portfolioData.memberships}
          capabilities={portfolioData.capabilities}
        />
        <Projects
          filters={portfolioData.projectFilters}
          featuredProject={portfolioData.featuredProject}
          otherProjects={portfolioData.otherProjects}
        />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Contact profile={portfolioData.profile} />
      </main>
      <Footer profile={portfolioData.profile} />
    </div>
  );
}

export default App;
