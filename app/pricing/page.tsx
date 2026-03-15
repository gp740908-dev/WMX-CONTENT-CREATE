import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { PricingCards } from '@/components/pricing/PricingCards';
import { CompareFeatures } from '@/components/pricing/CompareFeatures';
import { CreditUsage } from '@/components/pricing/CreditUsage';
import { PricingFAQ } from '@/components/pricing/PricingFAQ';

export default function PricingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-text-primary">
      <Navbar />
      <div className="flex-1 pt-32 pb-24">
        <PricingCards />
        <CompareFeatures />
        <CreditUsage />
        <PricingFAQ />
      </div>
      <Footer />
    </main>
  );
}
