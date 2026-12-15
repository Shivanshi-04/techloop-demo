import { POPULAR_DEALS } from '../../data/products';
import { Section } from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from '../marketplace/ProductCard';

export default function PopularDealsSection() {
  return (
    <Section id="popular-deals" className="pt-10 pb-6 sm:pt-12 sm:pb-8">
      <SectionHeading
        title="Popular Deals"
        subtitle="Top picks. Best value. Certified refurbished."
        actionLabel="View All Products"
        actionTo="/buy"
      />

      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {POPULAR_DEALS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}
