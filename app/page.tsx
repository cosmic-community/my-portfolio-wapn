import HeroSection from '@/components/HeroSection';
import FeaturedProjects from '@/components/FeaturedProjects';
import SkillsPreview from '@/components/SkillsPreview';
import ExperiencePreview from '@/components/ExperiencePreview';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <SkillsPreview />
      <ExperiencePreview />
    </>
  );
}