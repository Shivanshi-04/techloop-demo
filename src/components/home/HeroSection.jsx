import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Recycle,
  ShieldCheck,
  Star,
  Tag,
} from 'lucide-react';
import { HERO_AVATARS, HERO_SLIDES } from '../../data/homepage';
import { Container } from '../layout/Container';
import Button from '../ui/Button';

export default function HeroSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="tl-hero-surface relative overflow-hidden pt-6 pb-11 sm:pt-8 sm:pb-13 lg:pt-10 lg:pb-14">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Copy, CTAs, Social Proof */}
          <div className="min-w-0 lg:col-span-6">
            <p className="tl-eyebrow-accent">Refurbished. Tested. Trusted.</p>

            <h1 className="tl-display mt-2">
              Upgrade Your Tech,
              <span className="mt-0.5 block text-[var(--tl-orange-primary)]">
                Not Your Budget.
              </span>
            </h1>

            <p className="tl-body-lg mt-4 max-w-[33rem]">
              Buy pre-owned smartphones, laptops and gadgets at the best prices. Sell your old
              devices. Get expert repair services &mdash; all in one place.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button to="/buy" size="lg">
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button to="/sell" variant="secondary" size="lg">
                <Tag className="h-4 w-4 text-[var(--tl-orange-primary)]" aria-hidden="true" />
                <span>Sell Your Device</span>
              </Button>
            </div>

            {/* Customer Social Proof Row (Demo Placeholder) */}
            <div
              className="mt-5 flex flex-wrap items-center gap-2.5"
              title="Demo placeholder customer satisfaction metric"
            >
              <div className="flex -space-x-2">
                {HERO_AVATARS.map((avatar) => (
                  <span
                    key={avatar.id}
                    style={{ backgroundColor: avatar.bg, color: avatar.color }}
                    className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-white shadow-xs"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6 translate-y-0.5 fill-current opacity-85">
                      <circle cx="12" cy="8.5" r="4" />
                      <path d="M4.5 20.5c0-3.9 3.4-6.5 7.5-6.5s7.5 2.6 7.5 6.5" />
                    </svg>
                  </span>
                ))}
              </div>

              <span className="text-xs font-medium text-[var(--tl-text-secondary)]">
                Trusted by 1M+ happy customers
              </span>

              <div className="flex items-center gap-0.5" aria-label="5 out of 5 star demo rating">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-[var(--tl-orange-primary)] text-[var(--tl-orange-primary)]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dominant Electronics Showcase + Floating Badges */}
          <div className="relative flex min-w-0 items-center justify-center lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-6">
              {/* Soft Circular Orange Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#FFD7BA]/70 via-[#FFEAD8]/65 to-transparent sm:h-[360px] sm:w-[360px]"
              />

              {/* Subtle Decorative Accent Dots / Sparkle */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-8 top-12 hidden h-2.5 w-2.5 rounded-full bg-[var(--tl-orange-secondary)]/55 sm:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-14 left-12 hidden h-2 w-2 rounded-full bg-[var(--tl-orange-primary)]/45 sm:block"
              />

              {/* Subtle Pedestal Base */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 h-9 w-[84%] -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-[#F1DFD0]/75 to-transparent blur-[2px]"
              />

              {/* Hero Product Composition Image */}
              <div className="relative z-10 flex min-h-[210px] items-center justify-center sm:min-h-[300px]">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 82% 78% at 50% 50%, #000 54%, transparent 94%)',
                    maskImage:
                      'radial-gradient(ellipse 82% 78% at 50% 50%, #000 54%, transparent 94%)',
                  }}
                  className="max-h-[245px] w-full object-contain brightness-[1.09] contrast-[1.07] mix-blend-multiply transition-opacity duration-300 sm:max-h-[330px]"
                />
              </div>

              {/* Floating Top-Left Warranty Badge */}
              <div className="absolute left-0 top-0 z-20 flex items-center gap-1.5 rounded-[var(--tl-radius-md)] border border-white/80 bg-white/95 px-2.5 py-1.5 shadow-[var(--tl-shadow-md)] backdrop-blur-xs sm:left-2 sm:top-5 sm:gap-2 sm:px-3 sm:py-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)] sm:h-8 sm:w-8">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-bold text-[var(--tl-navy-dark)] sm:text-[11px]">
                    {currentSlide.badgeTop}
                  </p>
                  <p className="text-[9px] text-[var(--tl-text-secondary)] sm:text-[10px]">
                    Certified Devices
                  </p>
                </div>
              </div>

              {/* Floating Top-Right Sustainability Badge */}
              <div className="absolute right-0 top-11 z-20 flex items-center gap-1.5 rounded-[var(--tl-radius-md)] border border-white/80 bg-white/95 px-2.5 py-1.5 shadow-[var(--tl-shadow-md)] backdrop-blur-xs sm:right-2 sm:top-10 sm:gap-2 sm:px-3 sm:py-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)] sm:h-8 sm:w-8">
                  <Recycle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-bold text-[var(--tl-navy-dark)] sm:text-[11px]">
                    {currentSlide.badgeRight}
                  </p>
                  <p className="text-[9px] text-[var(--tl-text-secondary)] sm:text-[10px]">
                    Eco-Friendly Tech
                  </p>
                </div>
              </div>

              {/* Handwritten Caption & Subtle Slider Arrows */}
              <div className="relative z-20 mt-2 flex items-center justify-end gap-3 pr-1">
                <p className="font-[family-name:var(--tl-font-accent)] text-base font-bold text-[var(--tl-orange-primary)] sm:text-lg">
                  {currentSlide.caption}
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous showcase slide"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--tl-border)] bg-white text-[var(--tl-text-secondary)] shadow-xs transition-colors hover:border-[var(--tl-orange-primary)] hover:text-[var(--tl-orange-primary)] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next showcase slide"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--tl-border)] bg-white text-[var(--tl-text-secondary)] shadow-xs transition-colors hover:border-[var(--tl-orange-primary)] hover:text-[var(--tl-orange-primary)] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
