import ProfileCard from './components/ProfileCard.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import SocialLinks from './components/SocialLinks.jsx';

const socialLinks = [
  {
    platform: 'Instagram',
    url: 'https://instagram.com',
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com',
  },
];

const featuredProject = {
  title: 'Creator Portfolio',
  description: 'A clean one-page portfolio for sharing profile links, project highlights, and contact details.',
  projectUrl: 'https://github.com',
};

function App() {
  return (
    <main className="app-shell">
      <section className="profile-panel" aria-label="InstaBio profile">
        <p className="eyebrow">InstaBio</p>
        <ProfileCard
          name="Lea Morgan"
          profilePictureUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=320&q=80"
          bio="Frontend developer, coffee-note collector, and maker of small useful web tools."
        />
        <SocialLinks links={socialLinks} theme="dark" />
      </section>

      <section className="project-section" aria-label="Featured project">
        <ProjectCard
          title={featuredProject.title}
          description={featuredProject.description}
          projectUrl={featuredProject.projectUrl}
        />
      </section>
    </main>
  );
}

export default App;
