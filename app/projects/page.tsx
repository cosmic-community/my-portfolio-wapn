import type { Metadata } from 'next';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Projects | My Portfolio',
  description: 'Explore my portfolio of projects showcasing creative development and technical skills.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 mb-4">
            Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            All <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            A collection of projects that showcase my skills, creativity, and passion for building great software.
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
            <p className="text-navy-400">
              Projects will appear here once they are added to the CMS.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}