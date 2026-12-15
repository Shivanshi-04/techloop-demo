import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function NotFoundPage() {
  return (
    <Section className="py-12 sm:py-16">
      <Card warm padding="lg" className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)]">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>
        <Badge tone="orange" className="mt-4">404 &mdash; Page Not Found</Badge>
        <h1 className="tl-h1 mt-3">We couldn&apos;t find that page</h1>
        <p className="tl-body mt-2">
          The route you requested doesn&apos;t exist in the TechLoop demo. Head back to the
          homepage or browse certified refurbished products.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to="/buy" variant="secondary">
            <span>Browse Products</span>
          </Button>
        </div>
        <p className="mt-4 text-xs text-[var(--tl-text-muted)]">
          Need help? Visit our <Link to="/contact" className="font-semibold text-[var(--tl-orange-primary)] hover:underline">Contact page</Link>.
        </p>
      </Card>
    </Section>
  );
}
