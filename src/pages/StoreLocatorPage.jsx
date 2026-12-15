import { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, Phone, Search, X } from 'lucide-react';
import { DEMO_STORES, STORE_CITIES } from '../data/storesData';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function StoreLocatorPage() {
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [query, setQuery] = useState('');
  const [activeStoreId, setActiveStoreId] = useState(DEMO_STORES[0].id);

  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_STORES.filter((store) => {
      if (selectedCity !== 'All Cities' && store.city !== selectedCity) return false;
      if (!q) return true;
      return (
        store.city.toLowerCase().includes(q) ||
        store.pinCode.includes(q) ||
        store.name.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q)
      );
    });
  }, [selectedCity, query]);

  const activeStore =
    filteredStores.find((s) => s.id === activeStoreId) || filteredStores[0] || null;

  return (
    <Section className="py-8 sm:py-10">
      <div className="flex flex-col gap-3 border-b border-[var(--tl-border)] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge tone="orange">Fictional Demo Locations</Badge>
          <h1 className="tl-h1 mt-2">TechLoop Store Locator</h1>
          <p className="tl-body mt-1.5">
            Search by city or PIN code to explore sample demonstration hubs (not real physical branches).
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--tl-text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or PIN code (e.g. 560038)"
            aria-label="Search demo stores by city or PIN code"
            className="w-full rounded-full border border-[var(--tl-border)] bg-white py-2 pl-10 pr-8 text-sm focus:border-[var(--tl-orange-primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear store search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* City Filter Chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {STORE_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => setSelectedCity(city)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCity === city
                ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-primary)] text-white'
                : 'border-[var(--tl-border)] bg-white text-[var(--tl-navy-dark)] hover:border-[var(--tl-orange-primary)]'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {filteredStores.length === 0 ? (
        <Card warm padding="lg" className="mt-6 text-center">
          <p className="tl-h3">No demo stores matched &ldquo;{query}&rdquo;</p>
          <p className="tl-body-sm mt-1">
            Try searching Bengaluru, Mumbai, Delhi, Hyderabad, Pune, or PIN 560038.
          </p>
          <Button
            size="sm"
            className="mt-4"
            onClick={() => {
              setSelectedCity('All Cities');
              setQuery('');
            }}
          >
            Show All Demo Stores
          </Button>
        </Card>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Store List */}
          <div className="space-y-3.5 lg:col-span-7">
            {filteredStores.map((store) => {
              const selected = activeStore?.id === store.id;
              return (
                <Card
                  key={store.id}
                  interactive
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected}
                  onClick={() => setActiveStoreId(store.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStoreId(store.id);
                    }
                  }}
                  className={`cursor-pointer ${
                    selected ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-tint)]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-[var(--tl-orange-primary)]">
                        {store.city} · PIN {store.pinCode}
                      </span>
                      <h2 className="tl-h3 mt-0.5">{store.name}</h2>
                    </div>
                    <Badge tone="neutral">Demo Hub</Badge>
                  </div>

                  <p className="mt-2 flex items-start gap-2 text-xs text-[var(--tl-text-secondary)]">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tl-orange-primary)]" />
                    <span>{store.address}</span>
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {store.services.map((srv) => (
                      <Badge key={srv} tone="orange">
                        {srv}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Selected Store Detail Card */}
          {activeStore && (
            <div className="lg:col-span-5">
              <Card padding="lg" className="sticky top-24">
                <img
                  src="/assets/services/find-store.jpg"
                  alt="TechLoop demonstration store exterior"
                  loading="lazy"
                  className="h-44 w-full rounded-[var(--tl-radius-md)] object-cover"
                />

                <h2 className="tl-h3 mt-4">{activeStore.name}</h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--tl-text-secondary)]">
                  {activeStore.address}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-[var(--tl-border-subtle)] pt-4 text-xs">
                  <p className="flex items-center gap-2 text-[var(--tl-navy-dark)]">
                    <Clock className="h-4 w-4 text-[var(--tl-orange-primary)]" />
                    <span>{activeStore.hours}</span>
                  </p>
                  <p className="flex items-center gap-2 text-[var(--tl-navy-dark)]">
                    <Phone className="h-4 w-4 text-[var(--tl-orange-primary)]" />
                    <span>{activeStore.phone} (Demo Line)</span>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Button
                    href={`https://www.google.com/maps/search/?api=1&query=${activeStore.mapQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                  <Button to="/repair" variant="secondary">
                    Book Demo Visit
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
