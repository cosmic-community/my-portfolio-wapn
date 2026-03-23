import type { WorkExperience } from '@/types';
import { getMetafieldValue } from '@/types';

interface ExperienceCardProps {
  experience: WorkExperience;
  index?: number;
  isLast?: boolean;
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return 'Present';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ExperienceCard({ experience, index = 0, isLast = false }: ExperienceCardProps) {
  const company = getMetafieldValue(experience.metadata?.company);
  const role = getMetafieldValue(experience.metadata?.role);
  const description = getMetafieldValue(experience.metadata?.description);
  const startDate = experience.metadata?.start_date;
  const endDate = experience.metadata?.end_date;
  const companyLogo = experience.metadata?.company_logo;

  return (
    <div
      className="relative flex gap-6 pb-12"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-6 top-14 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />
      )}

      {/* Timeline Dot / Logo */}
      <div className="relative flex-shrink-0">
        {companyLogo?.imgix_url ? (
          <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-indigo-500/30 bg-navy-800">
            <img
              src={`${companyLogo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
              alt={company || experience.title}
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            {(company || experience.title).charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 glass-card glass-card-hover rounded-xl p-6 transition-all duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg font-bold text-white">
              {role || experience.title}
            </h3>
            {company && (
              <p className="text-accent-cyan font-medium text-sm">{company}</p>
            )}
          </div>
          <span className="flex-shrink-0 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 text-xs font-medium border border-indigo-500/20">
            {formatDate(startDate)} — {formatDate(endDate)}
          </span>
        </div>

        {description && (
          <p className="text-navy-300 text-sm leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}