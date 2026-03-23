// app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getProjects } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found | My Portfolio' };
  }

  return {
    title: `${project.title} | My Portfolio`,
    description: getMetafieldValue(project.metadata?.description) || `View the ${project.title} project.`,
  };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const screenshot = project.metadata?.screenshot;
  const techStack = getMetafieldValue(project.metadata?.tech_stack);
  const techTags = techStack
    ? techStack.split(',').map((t) => t.trim()).filter(Boolean)
    : [];
  const liveUrl = getMetafieldValue(project.metadata?.live_url);
  const githubUrl = getMetafieldValue(project.metadata?.github_url);
  const description = getMetafieldValue(project.metadata?.description);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Projects
          </Link>
        </nav>

        {/* Project Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">{project.title}</h1>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/20"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Live
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Source Code
              </a>
            )}
          </div>

          {/* Tech Stack */}
          {techTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {techTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/15 text-indigo-300 text-sm font-medium border border-indigo-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Screenshot */}
        {screenshot?.imgix_url && (
          <div className="glass-card rounded-2xl overflow-hidden mb-10">
            <img
              src={`${screenshot.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={project.title}
              width={800}
              height={450}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Description / Content */}
        <div className="glass-card rounded-2xl p-8">
          {description && (
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-navy-200 leading-relaxed text-lg">{description}</p>
            </div>
          )}

          {project.content && (
            <div
              className="prose prose-invert prose-lg max-w-none mt-6 text-navy-200"
              dangerouslySetInnerHTML={{ __html: project.content }}
            />
          )}

          {!description && !project.content && (
            <p className="text-navy-400 text-center py-8">
              No detailed description available for this project yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}