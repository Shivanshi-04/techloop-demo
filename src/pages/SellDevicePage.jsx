import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, RotateCcw, Sparkles } from 'lucide-react';
import {
  calculateDemoSellQuote,
  CONDITION_QUESTIONS,
  SELL_CATALOG,
  SELL_CATEGORIES,
} from '../data/sellData';
import { formatINR } from '../utils/formatters';
import {
  validateEmail,
  validateIndianMobile,
  validatePinCode,
  validateRequired,
} from '../utils/validators';
import { useMarketplace } from '../context/MarketplaceContext';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/FormControls';

const STEPS = [
  'Device Selection',
  'Condition Check',
  'Demo Quote',
  'Contact Info',
  'Review & Submit',
];

const INITIAL_FORM = {
  category: 'smartphone',
  brand: 'Apple',
  modelId: 'iphone-13',
  storage: '128GB',
  conditions: {
    powerOn: 'yes',
    screen: 'flawless',
    body: 'clean',
    accessories: 'both',
  },
  contact: {
    name: '',
    email: '',
    phone: '',
    city: '',
    pinCode: '',
    address: '',
  },
};

export default function SellDevicePage() {
  const { showToast } = useMarketplace();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [submittedRef, setSubmittedRef] = useState('');

  const availableBrands = useMemo(() => {
    return Object.keys(SELL_CATALOG[form.category] || {});
  }, [form.category]);

  const availableModels = useMemo(() => {
    return SELL_CATALOG[form.category]?.[form.brand] || [];
  }, [form.category, form.brand]);

  const selectedModel = useMemo(
    () => availableModels.find((m) => m.id === form.modelId) || availableModels[0],
    [availableModels, form.modelId]
  );

  const estimatedValue = useMemo(() => calculateDemoSellQuote(form), [form]);

  const contactErrors = useMemo(() => {
    return {
      name: validateRequired(form.contact.name, 'Full name'),
      email: validateEmail(form.contact.email),
      phone: validateIndianMobile(form.contact.phone),
      city: validateRequired(form.contact.city, 'City'),
      pinCode: validatePinCode(form.contact.pinCode),
      address: validateRequired(form.contact.address, 'Pickup address'),
    };
  }, [form.contact]);

  const isContactValid = useMemo(
    () => Object.values(contactErrors).every((err) => !err),
    [contactErrors]
  );

  const handleCategoryChange = (catId) => {
    const brands = Object.keys(SELL_CATALOG[catId] || {});
    const nextBrand = brands[0] || '';
    const models = SELL_CATALOG[catId]?.[nextBrand] || [];
    const nextModel = models[0];
    setForm((prev) => ({
      ...prev,
      category: catId,
      brand: nextBrand,
      modelId: nextModel?.id || '',
      storage: nextModel?.storages?.[0] || 'Standard',
    }));
  };

  const handleBrandChange = (brandName) => {
    const models = SELL_CATALOG[form.category]?.[brandName] || [];
    const nextModel = models[0];
    setForm((prev) => ({
      ...prev,
      brand: brandName,
      modelId: nextModel?.id || '',
      storage: nextModel?.storages?.[0] || 'Standard',
    }));
  };

  const handleModelChange = (modelId) => {
    const model = availableModels.find((m) => m.id === modelId);
    setForm((prev) => ({
      ...prev,
      modelId,
      storage: model?.storages?.[0] || 'Standard',
    }));
  };

  const updateContact = (field, value) => {
    setForm((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleNext = () => {
    if (step === 3 && !isContactValid) {
      setTouched({
        name: true,
        email: true,
        phone: true,
        city: true,
        pinCode: true,
        address: true,
      });
      showToast({
        type: 'error',
        title: 'Incomplete contact details',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handleSubmitQuote = () => {
    const refId = `TL-SELL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    showToast({
      type: 'success',
      title: 'Demo sell request preview created',
      message: `Reference ${refId} generated (demo simulation only).`,
    });
  };

  const handleRestart = () => {
    setForm(INITIAL_FORM);
    setTouched({});
    setSubmittedRef('');
    setStep(0);
  };

  if (submittedRef) {
    return (
      <Section className="py-10">
        <Card warm padding="lg" className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tl-success-bg)] text-[var(--tl-success)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <Badge tone="orange" className="mt-4">Demo Quote Confirmation</Badge>
          <h1 className="tl-h1 mt-3">Pickup Request Preview Saved!</h1>
          <p className="tl-body mt-2">
            Demo Reference: <strong className="text-[var(--tl-navy-dark)]">{submittedRef}</strong>
          </p>

          <div className="mt-5 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] bg-white p-4 text-left text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tl-border-subtle)] pb-3">
              <div>
                <p className="font-bold text-[var(--tl-navy-dark)]">
                  {form.brand} {selectedModel?.name} ({form.storage})
                </p>
                <p className="text-xs text-[var(--tl-text-secondary)]">
                  Pickup Contact: {form.contact.name} · {form.contact.phone}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[var(--tl-text-secondary)]">Illustrative Demo Quote</p>
                <p className="tl-price text-xl text-[var(--tl-orange-primary)]">
                  {formatINR(estimatedValue)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--tl-text-muted)]">
              Notice: This is a frontend demonstration flow. No actual pickup or payout has been scheduled.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={handleRestart} variant="secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Estimate Another Device</span>
            </Button>
            <Button to="/buy">Browse Refurbished Tech</Button>
          </div>
        </Card>
      </Section>
    );
  }

  return (
    <Section className="py-8 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="tl-eyebrow-accent">Instant Trade-In Estimator</p>
          <h1 className="tl-h1 mt-1">Sell Your Device in Easy Steps</h1>
          <p className="tl-body mt-1.5">
            Select your device and condition to preview an illustrative demo valuation.
          </p>
        </div>

        {/* Step Progress Indicator */}
        <ol className="mt-7 grid grid-cols-5 gap-2">
          {STEPS.map((label, idx) => {
            const active = idx === step;
            const completed = idx < step;
            return (
              <li key={label} className="flex flex-col items-center text-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[var(--tl-orange-primary)] text-white shadow-[var(--tl-shadow-orange)]'
                      : completed
                      ? 'bg-[var(--tl-orange-light)] text-[var(--tl-orange-hover)]'
                      : 'border border-[var(--tl-border)] bg-white text-[var(--tl-text-muted)]'
                  }`}
                >
                  {completed ? '✓' : idx + 1}
                </span>
                <span
                  className={`mt-1.5 hidden text-[11px] font-medium sm:block ${
                    active ? 'font-bold text-[var(--tl-navy-dark)]' : 'text-[var(--tl-text-secondary)]'
                  }`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        <Card padding="lg" className="mt-6">
          {/* STEP 1: Category, Brand, Model, Storage */}
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="tl-h3">1. Select Device Category</h2>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SELL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`rounded-[var(--tl-radius-md)] border p-3.5 text-left transition-all ${
                        form.category === cat.id
                          ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)]'
                          : 'border-[var(--tl-border)] bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="text-sm font-bold text-[var(--tl-navy-dark)]">{cat.label}</p>
                      <p className="mt-0.5 text-[11px] text-[var(--tl-text-secondary)]">
                        {cat.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="tl-h3">2. Select Brand</h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {availableBrands.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => handleBrandChange(b)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        form.brand === b
                          ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-primary)] text-white'
                          : 'border-[var(--tl-border)] bg-white text-[var(--tl-navy-dark)]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h2 className="tl-h3">3. Select Model</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {availableModels.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleModelChange(m.id)}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                          form.modelId === m.id
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)] text-[var(--tl-orange-hover)]'
                            : 'border-[var(--tl-border)] bg-white text-[var(--tl-navy-dark)]'
                        }`}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="tl-h3">4. Select Storage</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(selectedModel?.storages || ['Standard']).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, storage: st }))}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                          form.storage === st
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)] text-[var(--tl-orange-hover)]'
                            : 'border-[var(--tl-border)] bg-white text-[var(--tl-navy-dark)]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Condition Questions */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="tl-h3">Assess Device Condition</h2>
                <p className="tl-body-sm mt-1">
                  Tell us about your {form.brand} {selectedModel?.name} ({form.storage}).
                </p>
              </div>

              {CONDITION_QUESTIONS.map((q) => (
                <div
                  key={q.key}
                  className="rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-4"
                >
                  <p className="text-sm font-semibold text-[var(--tl-navy-dark)]">{q.question}</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {q.options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            conditions: { ...prev.conditions, [q.key]: opt.value },
                          }))
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                          form.conditions[q.key] === opt.value
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)] font-semibold text-[var(--tl-orange-hover)]'
                            : 'border-[var(--tl-border)] bg-white text-[var(--tl-text-secondary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: Illustrative Demo Quote */}
          {step === 2 && (
            <div className="text-center">
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--tl-orange-light)] px-3 py-1 text-xs font-semibold text-[var(--tl-orange-hover)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Illustrative Demo Estimate</span>
              </div>

              <h2 className="tl-h2 mt-3">
                {form.brand} {selectedModel?.name} ({form.storage})
              </h2>

              <div className="mx-auto mt-5 max-w-md rounded-[var(--tl-radius-lg)] border border-[#F3E5D8] bg-[var(--tl-card-warm-bg)] p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--tl-text-secondary)]">
                  Estimated Demo Trade-In Value
                </p>
                <p className="tl-price mt-2 text-4xl text-[var(--tl-orange-primary)]">
                  {formatINR(estimatedValue)}
                </p>
                <p className="mt-3 flex items-start justify-center gap-1.5 text-xs text-[var(--tl-text-secondary)]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tl-orange-primary)]" />
                  <span>
                    This quote is an illustrative frontend demo estimate calculated from mock pricing rules, not a real offer.
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: Contact Info */}
          {step === 3 && (
            <div>
              <h2 className="tl-h3">Enter Pickup &amp; Contact Information</h2>
              <p className="tl-body-sm mt-1">
                Used only to preview the demo booking summary (nothing is transmitted).
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Input
                  id="sell-name"
                  label="Full Name"
                  required
                  value={form.contact.name}
                  onChange={(e) => updateContact('name', e.target.value)}
                  error={touched.name ? contactErrors.name : ''}
                  placeholder="e.g. Aarav Sharma"
                />
                <Input
                  id="sell-email"
                  label="Email Address"
                  type="email"
                  required
                  value={form.contact.email}
                  onChange={(e) => updateContact('email', e.target.value)}
                  error={touched.email ? contactErrors.email : ''}
                  placeholder="name@example.com"
                />
                <Input
                  id="sell-phone"
                  label="Indian Mobile Number"
                  type="tel"
                  required
                  value={form.contact.phone}
                  onChange={(e) => updateContact('phone', e.target.value)}
                  error={touched.phone ? contactErrors.phone : ''}
                  placeholder="10-digit number (e.g. 9876543210)"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    id="sell-city"
                    label="City"
                    required
                    value={form.contact.city}
                    onChange={(e) => updateContact('city', e.target.value)}
                    error={touched.city ? contactErrors.city : ''}
                    placeholder="Bengaluru"
                  />
                  <Input
                    id="sell-pin"
                    label="PIN Code"
                    required
                    value={form.contact.pinCode}
                    onChange={(e) => updateContact('pinCode', e.target.value)}
                    error={touched.pinCode ? contactErrors.pinCode : ''}
                    placeholder="560038"
                  />
                </div>
                <Textarea
                  id="sell-address"
                  label="Pickup Street Address (Demo)"
                  required
                  rows={2}
                  className="sm:col-span-2"
                  value={form.contact.address}
                  onChange={(e) => updateContact('address', e.target.value)}
                  error={touched.address ? contactErrors.address : ''}
                  placeholder="Apartment, street name, landmark"
                />
              </div>
            </div>
          )}

          {/* STEP 5: Review Submitted Information */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="tl-h3">Review Your Demo Quote &amp; Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-4 text-xs space-y-1.5">
                  <p className="font-bold text-sm text-[var(--tl-navy-dark)]">Device Summary</p>
                  <p>Model: <strong>{form.brand} {selectedModel?.name}</strong></p>
                  <p>Storage: <strong>{form.storage}</strong></p>
                  <p>Screen: <strong>{form.conditions.screen}</strong></p>
                  <p className="pt-2 text-base font-bold text-[var(--tl-orange-primary)]">
                    Demo Estimate: {formatINR(estimatedValue)}
                  </p>
                </div>

                <div className="rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-4 text-xs space-y-1.5">
                  <p className="font-bold text-sm text-[var(--tl-navy-dark)]">Contact Summary</p>
                  <p>Name: <strong>{form.contact.name}</strong></p>
                  <p>Email: <strong>{form.contact.email}</strong></p>
                  <p>Mobile: <strong>{form.contact.phone}</strong></p>
                  <p>Location: <strong>{form.contact.city} &mdash; {form.contact.pinCode}</strong></p>
                  <p>Address: <strong>{form.contact.address}</strong></p>
                </div>
              </div>
              <p className="text-xs text-[var(--tl-text-muted)]">
                Frontend demo preview only &mdash; submitting creates a local confirmation screen without sending data or scheduling a real pickup.
              </p>
            </div>
          )}

          {/* Step Navigation Controls */}
          <div className="mt-7 flex items-center justify-between border-t border-[var(--tl-border)] pt-5">
            <Button
              variant="secondary"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>

            {step < STEPS.length - 1 ? (
              <Button
                onClick={handleNext}
                disabled={step === 3 && !isContactValid}
              >
                <span>{step === 2 ? 'Continue with Demo Quote' : 'Next'}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmitQuote}>
                <span>Confirm Demo Request</span>
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </Section>
  );
}
