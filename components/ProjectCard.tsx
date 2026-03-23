import Link from 'next/link';
import type { Project } from '@/types';
import { getMetafieldValue } from '@/types';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const screenshot = project.metadata?.screenshot;
  const techStack = getMetafieldValue(project.metadata?.tech_stack);
  const techTags = techStack
    ? techStack.split(',').map((t) => t.trim()).filter(Boolean)
    : [];
  const liveUrl = getMetafieldValue(project.metadata?.live_url);
  const githubUrl = getMetafieldValue(project.metadata?.github_url);

  return (
    <div
      className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-500 group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Screenshot */}
      <div className="relative overflow-hidden aspect-video bg-navy-900">
        {screenshot?.imgix_url ? (
          <img
            src={`${screenshot.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={project.title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-900/50 to-purple-900/50">
            <span className="text-5xl">🚀</span>
          </div>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="flex gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan/20 text-accent-cyan text-xs font-medium hover:bg-accent-cyan/30 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <Link href={`/projects/${project.slug}`} className="block group/title">
          <h3 className="text-xl font-bold text-white group-hover/title:text-accent-cyan transition-colors duration-300 mb-2">
            {project.title}
          </h3>
        </Link>

        {project.metadata?.description && (
          <p className="text-navy-300 text-sm leading-relaxed mb-4 line-clamp-2">
            {getMetafieldValue(project.metadata.description)}
          </p>
        )}

        {/* Tech Stack */}
        {techTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {techTags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-indigo-500/15 text-indigo-300 text-xs font-medium border border-indigo-500/20"
              >
                {tag}
              </span>
            ))}
            {techTags.length > 5 && (
              <span className="px-2.5 py-1 rounded-md bg-white/5 text-navy-400 text-xs font-medium">
                +{techTags.length - 5} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}