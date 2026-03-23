import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { getFeaturedProjects } from '@/lib/cosmic';

export default async function FeaturedProjects() {
  const projects = await getFeaturedProjects();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 mb-4">
            Featured Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for building great digital experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300"
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}