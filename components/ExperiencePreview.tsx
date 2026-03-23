import Link from 'next/link';
import ExperienceCard from '@/components/ExperienceCard';
import { getWorkExperience } from '@/lib/cosmic';

export default async function ExperiencePreview() {
  const experiences = await getWorkExperience();

  if (experiences.length === 0) {
    return null;
  }

  const displayExperiences = experiences.slice(0, 3);

  return (
    <section className="py-24 px-4 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-4">
            Career
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            My professional journey and the companies I&apos;ve contributed to.
          </p>
        </div>

        {/* Timeline */}
        <div>
          {displayExperiences.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={index}
              isLast={index === displayExperiences.length - 1}
            />
          ))}
        </div>

        {/* View All Link */}
        {experiences.length > 3 && (
          <div className="text-center mt-8">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300"
            >
              View Full Experience
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}