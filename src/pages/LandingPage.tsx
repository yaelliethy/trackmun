import { Nav } from '@/sections/Nav';
import { Hero } from '@/sections/Hero';
import { SocialProof } from '@/sections/SocialProof';
import { Features } from '@/sections/Features';
import { HowItWorks } from '@/sections/HowItWorks';
import { Gallery } from '@/sections/Gallery';
import { ForDelegates } from '@/sections/ForDelegates';
import { CtaSection } from '@/sections/CtaSection';
import { Sponsors } from '@/sections/Sponsors';
import { Footer } from '@/sections/Footer';

export function LandingPage() {
  return (
    <div className="landing bg-black min-h-screen">
      <Nav />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Gallery />
      <ForDelegates />
      <CtaSection />
      <Sponsors />
      <Footer />
    </div>
  );
}
