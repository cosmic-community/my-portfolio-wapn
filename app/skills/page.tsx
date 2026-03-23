import type { Metadata } from 'next';
import SkillCard from '@/components/SkillCard';
import { getSkills } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';
import type { Skill } from '@/types';

export const metadata: Metadata = {
  title: 'Skills | My Portfolio',
  description: 'My technical skills, tools, and technologies.',
};

export default async function SkillsPage() {
  const skills = await getSkills();

  // Group skills by category
  const skillsByCategory: Record<string, Skill[]> = {};
  const uncategorized: Skill[] = [];

  skills.forEach((skill) => {
    const category = getMetafieldValue(skill.metadata?.category);
    if (category) {
      if (!skillsByCategory[category]) {
        skillsByCategory[category] = [];
      }
      skillsByCategory[category]!.push(skill);
    } else {
      uncategorized.push(skill);
    }
  });

  const categories = Object.keys(skillsByCategory).sort();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 mb-4">
            Technical
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            The technologies, tools, and frameworks I use to build exceptional digital experiences.
          </p>
        </div>

        {skills.length > 0 ? (
          <div className="space-y-16">
            {/* Categorized Skills */}
            {categories.map((category) => {
              const categorySkills = skillsByCategory[category];

              if (!categorySkills || categorySkills.length === 0) {
                return null;
              }

              return (
                <div key={category}>
                  <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-2xl font-bold text-white capitalize">{category}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 text-xs font-medium">
                      {categorySkills.length}
                    </span>
                    <div className="flex-1 h-px bg-indigo-500/20" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {categorySkills.map((skill, index) => (
                      <SkillCard key={skill.id} skill={skill} index={index} />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Uncategorized Skills */}
            {uncategorized.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-2xl font-bold text-white">Other</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 text-xs font-medium">
                    {uncategorized.length}
                  </span>
                  <div className="flex-1 h-px bg-indigo-500/20" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {uncategorized.map((skill, index) => (
                    <SkillCard key={skill.id} skill={skill} index={index} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">⚙️</div>
            <h3 className="text-xl font-semibold text-white mb-2">No skills listed yet</h3>
            <p className="text-navy-400">
              Skills will appear here once they are added to the CMS.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}