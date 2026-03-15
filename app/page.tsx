import { AnnouncementBar } from '@/components/landing/AnnouncementBar';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { TrustedBy } from '@/components/landing/TrustedBy';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { Features } from '@/components/landing/Features';
import { Workflow } from '@/components/landing/Workflow';
import { InteractivePreview } from '@/components/landing/InteractivePreview';
import { UseCases } from '@/components/landing/UseCases';
import { BeforeAfter } from '@/components/landing/BeforeAfter';
import { Pricing } from '@/components/landing/Pricing';
import { FAQ } from '@/components/landing/FAQ';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <TrustedBy />
      <ProblemSolution />
      <Features />
      <Workflow />
      <InteractivePreview />
      <UseCases />
      <BeforeAfter />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
