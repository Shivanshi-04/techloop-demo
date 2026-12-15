import { CheckCircle2, Leaf, RefreshCw, ShieldCheck } from 'lucide-react';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const QUALITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: '32-Point Hardware Diagnostics (Demo)',
    text: 'Every smartphone, laptop, and tablet in our demo showcase goes through display, battery, speaker, mic, and port verification.',
  },
  {
    icon: RefreshCw,
    title: '7-Day Easy Return Preview',
    text: 'Demonstrates a transparent 7-day replacement and return workflow with clear warranty tiers from 6 to 12 months.',
  },
  {
    icon: Leaf,
    title: 'Circular Tech Sustainability',
    text: 'Extending device lifespans keeps electronics out of landfills and makes flagship performance accessible.',
  },
];

export default function AboutPage() {
  return (
    <Section className="py-8 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-[var(--tl-radius-xl)] border border-[#F3E5D8] bg-[var(--tl-card-warm-bg)] p-6 sm:p-9">
          <Badge tone="orange">About TechLoop</Badge>
          <h1 className="tl-h1 mt-3">Better Tech. Longer Life.</h1>
          <p className="tl-body-lg mt-3">
            TechLoop is a modern refurbished electronics marketplace demo designed to make certified
            pre-owned devices trustworthy, transparent, and effortless to buy, sell, or repair.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button to="/buy">Explore Refurbished Deals</Button>
            <Button to="/sell" variant="secondary">Try Demo Sell Estimator</Button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {QUALITY_PILLARS.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <Icon className="h-7 w-7 text-[var(--tl-orange-primary)]" />
              <h2 className="tl-h3 mt-3">{title}</h2>
              <p className="tl-body-sm mt-2">{text}</p>
            </Card>
          ))}
        </div>

        <Card padding="lg">
          <h2 className="tl-h2">Demo Policy Summary</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--tl-text-secondary)]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
              <span>All product prices, 1M+ customer counts, ratings, and 6–12 month warranty badges are demonstration placeholders.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
              <span id="privacy">Privacy Notice (Demo): Cart and wishlist items are stored locally in your browser via localStorage; no personal data is sent to any server.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
              <span id="terms">Terms Notice (Demo): Trade-in quotes, repair estimates, and store addresses are illustrative UI flows only.</span>
            </li>
          </ul>
        </Card>
      </div>
    </Section>
  );
}
