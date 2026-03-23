import type { Metadata } from 'next';
import ExperienceCard from '@/components/ExperienceCard';
import { getWorkExperience } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Work Experience | My Portfolio',
  description: 'My professional journey and career history.',
};

export default async function ExperiencePage() {
  const experiences = await getWorkExperience();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-4">
            Career
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            My professional journey, roles, and contributions across various companies and organizations.
          </p>
        </div>

        {/* Timeline */}
        {experiences.length > 0 ? (
          <div>
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                index={index}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">💼</div>
            <h3 className="text-xl font-semibold text-white mb-2">No experience entries yet</h3>
            <p className="text-navy-400">
              Work experience will appear here once it is added to the CMS.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}