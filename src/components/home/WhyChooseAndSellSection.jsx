import { ArrowRight, Headset, Recycle, ShieldCheck, Tag } from 'lucide-react';
import { SELL_STEPS, WHY_CHOOSE_ITEMS } from '../../data/homepage';
import { Section } from '../layout/Container';
import Button from '../ui/Button';

const WHY_ICONS = {
  ShieldCheck,
  Tag,
  Recycle,
  Headset,
};

export default function WhyChooseAndSellSection() {
  return (
    <Section className="py-5 sm:py-7">
      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Left Card: Why Choose TechLoop? */}
        <div className="flex min-w-0 flex-col justify-between rounded-[var(--tl-radius-lg)] border border-[#F3E5D8] bg-[var(--tl-card-warm-bg)] p-6 sm:p-7 lg:col-span-7">
          <div>
            <h2 className="tl-h2">
              Why Choose{' '}
              <span className="text-[var(--tl-orange-primary)]">TechLoop?</span>
            </h2>
            <p className="tl-body-sm mt-1.5">
              More than just a marketplace. We&apos;re your tech partner for life.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-[#EADCD0]">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-2.5 ${
                    idx === 0 ? 'xl:pr-3' : idx === WHY_CHOOSE_ITEMS.length - 1 ? 'xl:pl-3' : 'xl:px-3'
                  }`}
                >
                  <Icon
                    className="mt-0.5 h-6 w-6 shrink-0 text-[var(--tl-orange-primary)] stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--tl-font-heading)] text-[0.83rem] font-bold leading-snug text-[var(--tl-navy-dark)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--tl-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Banner: Sell Your Device in 3 Easy Steps */}
        <div className="relative flex min-h-[225px] min-w-0 items-center overflow-hidden rounded-[var(--tl-radius-lg)] border border-slate-800 bg-[var(--tl-navy-dark)] text-white lg:col-span-5">
          <img
            src="/assets/banners/sell-banner-bg.jpg"
            alt="Smartphone trade-in promotional background"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-left"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/35 via-slate-950/80 to-slate-950/95"
          />

          <div className="relative z-10 ml-auto flex w-full flex-col justify-center p-6 sm:w-[76%] sm:p-7">
            <p className="text-xs font-medium text-slate-200">
              Your old device still has value!
            </p>
            <h2 className="mt-1 font-[family-name:var(--tl-font-heading)] text-xl font-extrabold leading-tight text-white sm:text-[1.35rem]">
              Sell Your Device
              <span className="block text-[#FFB07D]">in 3 Easy Steps</span>
            </h2>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <ol className="flex flex-wrap items-center gap-3.5">
                {SELL_STEPS.map((item) => (
                  <li key={item.step} className="flex items-center gap-1.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tl-orange-primary)] text-[11px] font-bold text-white">
                      {item.step}
                    </span>
                    <span className="text-[11px] leading-tight text-slate-200">
                      <strong className="block font-semibold text-white">{item.title}</strong>
                      {item.subtitle}
                    </span>
                  </li>
                ))}
              </ol>

              <Button to="/sell" size="sm" className="shrink-0 px-4 py-2">
                <span>Sell Now</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
