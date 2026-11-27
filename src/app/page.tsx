import { pageMetadata } from '@/lib/seo';
import { site } from '@/config/site';
import { HeroSection } from '@/sections/home/HeroSection';
import { CredibilitySection } from '@/sections/home/CredibilitySection';
import { SolutionsSection } from '@/sections/home/SolutionsSection';
import { ProblemSection } from '@/sections/home/ProblemSection';
import { BusinessSection } from '@/sections/home/BusinessSection';
import { ProcessSection } from '@/sections/shared/ProcessSection';
import { AboutSection } from '@/sections/home/AboutSection';
import { OperatorsSection } from '@/sections/home/OperatorsSection';
import { AftercareSection } from '@/sections/home/AftercareSection';
import { TestimonialsSection } from '@/sections/home/TestimonialsSection';
import { FaqSection } from '@/sections/shared/FaqSection';
import { ConversionSection } from '@/sections/shared/ConversionSection';

export const metadata = pageMetadata('Planos de saúde em Alfenas', site.description, '/');

export default function HomePage() {
  return <><HeroSection /><CredibilitySection /><SolutionsSection /><ProblemSection /><BusinessSection /><ProcessSection /><AboutSection /><OperatorsSection /><AftercareSection /><TestimonialsSection /><FaqSection /><ConversionSection /></>;
}
