import HeroSection from '../components/home/HeroSection';
import TrustBenefitsBar from '../components/home/TrustBenefitsBar';
import PopularDealsSection from '../components/home/PopularDealsSection';
import WhyChooseAndSellSection from '../components/home/WhyChooseAndSellSection';
import ServicesSection from '../components/home/ServicesSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBenefitsBar />
      <PopularDealsSection />
      <WhyChooseAndSellSection />
      <ServicesSection />
    </>
  );
}
