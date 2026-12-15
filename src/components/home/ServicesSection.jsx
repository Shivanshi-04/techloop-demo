import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../../data/homepage';
import { Section } from '../layout/Container';

export default function ServicesSection() {
  return (
    <Section className="pt-5 pb-12 sm:pt-7 sm:pb-14">
      <div className="grid items-center gap-6 xl:grid-cols-12">
        {/* Intro Block */}
        <div className="min-w-0 xl:col-span-3">
          <h2 className="tl-h2 tl-heading-underline">Our Services</h2>
          <p className="tl-body-sm mt-3">
            Whatever your tech need, we&apos;ve got you covered.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 xl:col-span-9">
          {SERVICES_LIST.map((service) => (
            <Link
              key={service.id}
              to={service.to}
              className="group tl-card tl-card-interactive flex items-center gap-2.5 p-2.5 sm:p-3"
            >
              <div className="h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[var(--tl-radius-sm)] bg-[var(--tl-bg-subtle)]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="tl-img-zoom h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-[family-name:var(--tl-font-heading)] text-[0.84rem] font-bold leading-tight text-[var(--tl-navy-dark)] group-hover:text-[var(--tl-orange-primary)] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[0.72rem] leading-snug text-[var(--tl-text-secondary)]">
                  {service.description}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[0.73rem] font-semibold text-[var(--tl-orange-primary)]">
                  <span>{service.cta}</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
