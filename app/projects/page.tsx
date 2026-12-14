import { Metadata } from 'next';
import { VscFolderOpened, VscGithub, VscLinkExternal, VscRocket } from 'react-icons/vsc';

import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

import styles from '@/styles/ProjectsPage.module.css';

export const metadata: Metadata = {
  title: 'Projects',
};

const ProjectsPage = () => {
  const totalProjects = projects.length;
  const workProjects = projects.filter((p) => p.tier !== 'game');
  const gameProjects = projects.filter((p) => p.tier === 'game');

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.iconWrapper}>
              <VscFolderOpened className={styles.icon} size={24} />
            </div>
            <div className={styles.meta}>
              <span className={styles.count}>{totalProjects} Projects</span>
            </div>
          </div>

          <div className={styles.headerContent}>
            <h1 className={styles.title}>Featured Work</h1>
            <p className={styles.subtitle}>
              A collection of projects I&apos;ve built. Each represents
              a unique challenge and learning experience.
            </p>
          </div>
        </header>

        <div className={styles.grid}>
          {workProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <section className={styles.gamesSection}>
          <h2 className={styles.gamesSectionTitle}>Side Projects</h2>
          {gameProjects.length > 0 && (
            <div className={styles.grid}>
              {gameProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
          <a
            href="https://games.yanliangchan.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.gamesLink}
          >
            <VscRocket size={20} className={styles.gamesLinkIcon} />
            <div className={styles.gamesLinkText}>
              <span className={styles.gamesLinkTitle}>SAF-themed games</span>
              <span className={styles.gamesLinkSubtitle}>
                Enlisted, Command, and other fan-made projects built for fun — on their own page
              </span>
            </div>
            <VscLinkExternal size={14} className={styles.gamesLinkArrow} />
          </a>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerLine} />
          <a 
            href="https://github.com/Yanliangchan?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            <VscGithub size={18} />
            <span>Explore more on GitHub</span>
            <VscLinkExternal size={14} />
          </a>
        </footer>
      </div>
    </div>
  );
};

export default ProjectsPage;
