import Link from 'next/link';
import SkillCard from '@/components/SkillCard';
import { getSkills } from '@/lib/cosmic';

export default async function SkillsPreview() {
  const skills = await getSkills();

  if (skills.length === 0) {
    return null;
  }

  const displaySkills = skills.slice(0, 8);

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 mb-4">
            Technical Skills
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displaySkills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

        {/* View All Link */}
        {skills.length > 8 && (
          <div className="text-center mt-12">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300"
            >
              View All Skills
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