import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, RotateCcw, Wrench } from 'lucide-react';
import {
  REPAIR_BRANDS,
  REPAIR_CATEGORIES,
  REPAIR_ISSUES,
  REPAIR_SERVICE_TYPES,
  REPAIR_TIME_SLOTS,
} from '../data/repairData';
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
import { Input, Select } from '../components/ui/FormControls';

function getLocalISODate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function RepairServicesPage() {
  const { showToast } = useMarketplace();

  const [category, setCategory] = useState('smartphone');
  const [brand, setBrand] = useState('Apple');
  const [model, setModel] = useState('iPhone 13');
  const [issueId, setIssueId] = useState('screen');
  const [serviceTypeId, setServiceTypeId] = useState('doorstep');
  const [date, setDate] = useState(() => getLocalISODate(1));
  const [timeSlot, setTimeSlot] = useState(REPAIR_TIME_SLOTS[0]);
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '', pinCode: '' });
  const [touched, setTouched] = useState({});
  const [reviewMode, setReviewMode] = useState(false);
  const [confirmationId, setConfirmationId] = useState('');

  const brands = Object.keys(REPAIR_BRANDS[category] || {});
  const models = REPAIR_BRANDS[category]?.[brand] || [];
  const selectedIssue = REPAIR_ISSUES.find((i) => i.id === issueId) || REPAIR_ISSUES[0];
  const selectedService =
    REPAIR_SERVICE_TYPES.find((s) => s.id === serviceTypeId) || REPAIR_SERVICE_TYPES[0];
  const estimatedTotal = selectedIssue.price + selectedService.fee;

  const errors = useMemo(
    () => ({
      name: validateRequired(customer.name, 'Full name'),
      email: validateEmail(customer.email),
      phone: validateIndianMobile(customer.phone),
      pinCode: validatePinCode(customer.pinCode),
      date: validateRequired(date, 'Preferred date'),
    }),
    [customer, date]
  );

  const isFormValid = useMemo(() => Object.values(errors).every((e) => !e), [errors]);

  const handleCategoryChange = (nextCat) => {
    const nextBrands = Object.keys(REPAIR_BRANDS[nextCat] || {});
    const nextBrand = nextBrands[0] || '';
    const nextModels = REPAIR_BRANDS[nextCat]?.[nextBrand] || [];
    setCategory(nextCat);
    setBrand(nextBrand);
    setModel(nextModels[0] || '');
  };

  const handleBrandChange = (nextBrand) => {
    const nextModels = REPAIR_BRANDS[category]?.[nextBrand] || [];
    setBrand(nextBrand);
    setModel(nextModels[0] || '');
  };

  const updateCustomer = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!isFormValid) {
      setTouched({ name: true, email: true, phone: true, pinCode: true, date: true });
      showToast({
        type: 'error',
        title: 'Please check required fields',
        message: 'Enter valid contact details and preferred repair date.',
      });
      return;
    }
    setReviewMode(true);
  };

  const handleConfirm = () => {
    const id = `TL-REP-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationId(id);
    showToast({
      type: 'success',
      title: 'Repair request preview created',
      message: `Demo booking ID ${id} generated (no real appointment created).`,
    });
  };

  const handleReset = () => {
    setCustomer({ name: '', email: '', phone: '', pinCode: '' });
    setTouched({});
    setReviewMode(false);
    setConfirmationId('');
  };

  if (confirmationId) {
    return (
      <Section className="py-10">
        <Card warm padding="lg" className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tl-success-bg)] text-[var(--tl-success)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <Badge tone="orange" className="mt-4">Demo Repair Summary</Badge>
          <h1 className="tl-h1 mt-3">Repair Estimate Confirmed (Demo)</h1>
          <p className="tl-body mt-2">
            Reference: <strong className="text-[var(--tl-navy-dark)]">{confirmationId}</strong>
          </p>

          <div className="mt-5 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] bg-white p-4 text-left text-xs space-y-1.5">
            <p>Device: <strong>{brand} {model}</strong></p>
            <p>Issue: <strong>{selectedIssue.label}</strong></p>
            <p>Service: <strong>{selectedService.label}</strong></p>
            <p>Slot: <strong>{date} · {timeSlot}</strong></p>
            <p className="pt-2 text-sm font-bold text-[var(--tl-orange-primary)]">
              Illustrative Demo Price: {formatINR(estimatedTotal)}
            </p>
            <p className="text-[var(--tl-text-muted)]">
              Frontend demo only &mdash; no technician dispatch or live appointment is scheduled.
            </p>
          </div>

          <Button onClick={handleReset} variant="secondary" className="mt-6">
            <RotateCcw className="h-4 w-4" />
            <span>Book Another Demo Estimate</span>
          </Button>
        </Card>
      </Section>
    );
  }

  return (
    <Section className="py-8 sm:py-10">
      <div className="max-w-3xl">
        <p className="tl-eyebrow-accent">Precision Hardware Care</p>
        <h1 className="tl-h1 mt-1">TechLoop Repair Services</h1>
        <p className="tl-body mt-1.5">
          Configure your device issue and preferred slot to preview an illustrative repair estimate.
        </p>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card padding="lg">
            {reviewMode ? (
              <div className="space-y-4">
                <h2 className="tl-h3">Review Repair Request (Demo)</h2>
                <div className="rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-4 text-xs space-y-2">
                  <p>Device: <strong>{brand} {model}</strong></p>
                  <p>Issue: <strong>{selectedIssue.label}</strong> ({selectedIssue.duration})</p>
                  <p>Service Type: <strong>{selectedService.label}</strong></p>
                  <p>Date &amp; Slot: <strong>{date} · {timeSlot}</strong></p>
                  <p>Customer: <strong>{customer.name}</strong> · {customer.phone} · {customer.email}</p>
                  <p>PIN Code: <strong>{customer.pinCode}</strong></p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => setReviewMode(false)}>
                    Edit Details
                  </Button>
                  <Button onClick={handleConfirm}>
                    <CalendarCheck className="h-4 w-4" />
                    <span>Confirm Demo Booking</span>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReview} noValidate className="space-y-6">
                {/* Device Selection */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <Select
                    id="repair-category"
                    label="Category"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    options={REPAIR_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
                  />
                  <Select
                    id="repair-brand"
                    label="Brand"
                    value={brand}
                    onChange={(e) => handleBrandChange(e.target.value)}
                    options={brands.map((b) => ({ value: b, label: b }))}
                  />
                  <Select
                    id="repair-model"
                    label="Model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    options={models.map((m) => ({ value: m, label: m }))}
                  />
                </div>

                {/* Repair Issue */}
                <div>
                  <p className="tl-label text-[var(--tl-navy-dark)]">Select Repair Issue</p>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {REPAIR_ISSUES.map((issue) => (
                      <button
                        key={issue.id}
                        type="button"
                        onClick={() => setIssueId(issue.id)}
                        className={`rounded-[var(--tl-radius-md)] border p-3 text-left transition-all ${
                          issueId === issue.id
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)]'
                            : 'border-[var(--tl-border)] bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--tl-navy-dark)]">
                            {issue.label}
                          </span>
                          <span className="tl-price text-xs text-[var(--tl-orange-primary)]">
                            {formatINR(issue.price)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--tl-text-secondary)]">
                          {issue.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Type + Date & Slot */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="tl-label text-[var(--tl-navy-dark)]">Service Mode</p>
                    <div className="mt-2 space-y-2">
                      {REPAIR_SERVICE_TYPES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setServiceTypeId(st.id)}
                          className={`w-full rounded-lg border p-2.5 text-left text-xs transition-all ${
                            serviceTypeId === st.id
                              ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)]'
                              : 'border-[var(--tl-border)] bg-white'
                          }`}
                        >
                          <div className="flex justify-between font-bold text-[var(--tl-navy-dark)]">
                            <span>{st.label}</span>
                            <span>{st.fee === 0 ? 'Free' : `+${formatINR(st.fee)}`}</span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--tl-text-secondary)]">
                            {st.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Input
                      id="repair-date"
                      label="Preferred Date"
                      type="date"
                      required
                      min={getLocalISODate(0)}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setTouched((t) => ({ ...t, date: true }));
                      }}
                      error={touched.date ? errors.date : ''}
                    />
                    <Select
                      id="repair-slot"
                      label="Preferred Time Slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      options={REPAIR_TIME_SLOTS.map((s) => ({ value: s, label: s }))}
                    />
                  </div>
                </div>

                {/* Customer Contact */}
                <div className="grid gap-4 border-t border-[var(--tl-border)] pt-5 sm:grid-cols-2">
                  <Input
                    id="repair-name"
                    label="Full Name"
                    required
                    value={customer.name}
                    onChange={(e) => updateCustomer('name', e.target.value)}
                    error={touched.name ? errors.name : ''}
                    placeholder="e.g. Priya Nair"
                  />
                  <Input
                    id="repair-email"
                    label="Email Address"
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => updateCustomer('email', e.target.value)}
                    error={touched.email ? errors.email : ''}
                    placeholder="priya@example.com"
                  />
                  <Input
                    id="repair-phone"
                    label="Indian Mobile Number"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => updateCustomer('phone', e.target.value)}
                    error={touched.phone ? errors.phone : ''}
                    placeholder="10-digit mobile number"
                  />
                  <Input
                    id="repair-pin"
                    label="PIN Code"
                    required
                    value={customer.pinCode}
                    onChange={(e) => updateCustomer('pinCode', e.target.value)}
                    error={touched.pinCode ? errors.pinCode : ''}
                    placeholder="560038"
                  />
                </div>

                <Button type="submit" disabled={!isFormValid}>
                  <span>Review Repair Summary</span>
                </Button>
              </form>
            )}
          </Card>
        </div>

        {/* Right Summary Card */}
        <div className="lg:col-span-4">
          <Card warm className="sticky top-24">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-[var(--tl-orange-primary)]" />
              <h2 className="tl-h3">Demo Estimate Summary</h2>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--tl-text-secondary)]">Device</span>
                <span className="font-semibold text-[var(--tl-navy-dark)]">{brand} {model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--tl-text-secondary)]">{selectedIssue.label}</span>
                <span className="tl-price text-[var(--tl-navy-dark)]">{formatINR(selectedIssue.price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--tl-text-secondary)]">{selectedService.label}</span>
                <span className="tl-price text-[var(--tl-navy-dark)]">
                  {selectedService.fee === 0 ? 'Free' : formatINR(selectedService.fee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EADCD0] pt-3 text-sm font-bold text-[var(--tl-navy-dark)]">
                <span>Estimated Total</span>
                <span className="tl-price text-xl text-[var(--tl-orange-primary)]">
                  {formatINR(estimatedTotal)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--tl-text-secondary)]">
              Demo pricing only. No live technician booking or payment is triggered.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
