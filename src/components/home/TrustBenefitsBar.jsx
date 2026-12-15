import { Headset, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { TRUST_BENEFITS } from '../../data/homepage';
import { Container } from '../layout/Container';

const ICON_MAP = {
  ShieldCheck,
  RefreshCw,
  Truck,
  Headset,
};

export default function TrustBenefitsBar() {
  return (
    <section aria-label="Marketplace Trust Benefits" className="relative z-20 -mt-6 sm:-mt-8">
      <Container>
        <div className="rounded-[var(--tl-radius-lg)] border border-[var(--tl-border)] bg-white shadow-[var(--tl-shadow-md)]">
          <div className="grid grid-cols-1 divide-y divide-[var(--tl-border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_BENEFITS.map((benefit, index) => {
              const Icon = ICON_MAP[benefit.icon] || ShieldCheck;
              const isSecondRowTablet =
                index >= 2 ? 'sm:border-t sm:border-[var(--tl-border)] lg:border-t-0' : '';
              const isRightTablet =
                index % 2 === 1 ? 'sm:border-l sm:border-[var(--tl-border)] lg:border-l-0' : '';

              return (
                <div
                  key={benefit.id}
                  className={`flex items-center justify-start gap-3.5 px-5 py-4 lg:justify-center lg:py-4.5 ${isSecondRowTablet} ${isRightTablet}`}
                >
                  <Icon
                    className="h-7 w-7 shrink-0 text-[var(--tl-orange-primary)] stroke-[1.75]"
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <h2 className="font-[family-name:var(--tl-font-heading)] text-[0.88rem] font-bold leading-snug text-[var(--tl-navy-dark)]">
                      {benefit.title}
                      {benefit.subtitle && (
                        <span className="block font-semibold">{benefit.subtitle}</span>
                      )}
                    </h2>
                    <p className="mt-0.5 text-[0.74rem] text-[var(--tl-text-secondary)]">
                      {benefit.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
