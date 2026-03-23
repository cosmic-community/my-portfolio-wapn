import type { Skill } from '@/types';
import { getMetafieldValue } from '@/types';

interface SkillCardProps {
  skill: Skill;
  index?: number;
}

export default function SkillCard({ skill, index = 0 }: SkillCardProps) {
  const proficiencyRaw = getMetafieldValue(skill.metadata?.proficiency);
  const proficiency = parseInt(proficiencyRaw, 10);
  const proficiencyNum = isNaN(proficiency) ? 75 : Math.min(100, Math.max(0, proficiency));
  const category = getMetafieldValue(skill.metadata?.category);

  const iconValue = skill.metadata?.icon;
  let iconUrl: string | null = null;
  if (iconValue && typeof iconValue === 'object' && 'imgix_url' in iconValue) {
    iconUrl = iconValue.imgix_url;
  }

  const categoryColorMap: Record<string, string> = {
    frontend: 'from-cyan-500 to-blue-500',
    backend: 'from-emerald-500 to-teal-500',
    design: 'from-pink-500 to-rose-500',
    devops: 'from-amber-500 to-orange-500',
    tools: 'from-violet-500 to-purple-500',
    mobile: 'from-indigo-500 to-blue-600',
    database: 'from-green-500 to-emerald-600',
    other: 'from-gray-500 to-slate-500',
  };

  const categoryLower = category.toLowerCase();
  const gradientClass = categoryColorMap[categoryLower] || 'from-indigo-500 to-purple-500';

  return (
    <div
      className="glass-card glass-card-hover rounded-xl p-5 transition-all duration-500"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        {iconUrl ? (
          <img
            src={`${iconUrl}?w=80&h=80&fit=crop&auto=format,compress`}
            alt={skill.title}
            width={40}
            height={40}
            className="w-10 h-10 rounded-lg object-contain"
          />
        ) : (
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white font-bold text-sm`}>
            {skill.title.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-sm truncate">{skill.title}</h3>
          {category && (
            <span className="text-navy-400 text-xs capitalize">{category}</span>
          )}
        </div>
      </div>

      {/* Proficiency Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-xs text-navy-400">Proficiency</span>
          <span className="text-xs font-medium text-navy-200">{proficiencyNum}%</span>
        </div>
        <div className="w-full h-2 bg-navy-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${gradientClass} transition-all duration-1000`}
            style={{ width: `${proficiencyNum}%` }}
          />
        </div>
      </div>
    </div>
  );
}