import { useMemo, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { validateEmail, validateIndianMobile, validateRequired } from '../utils/validators';
import { useMarketplace } from '../context/MarketplaceContext';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Input, Select, Textarea } from '../components/ui/FormControls';

const TOPICS = [
  { value: 'order', label: 'Refurbished Order Question (Demo)' },
  { value: 'sell', label: 'Sell Device Quote Inquiry' },
  { value: 'repair', label: 'Repair Service Support' },
  { value: 'stores', label: 'Store Locator Feedback' },
];

export default function ContactPage() {
  const { showToast } = useMarketplace();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'order',
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = useMemo(
    () => ({
      name: validateRequired(form.name, 'Full name'),
      email: validateEmail(form.email),
      phone: validateIndianMobile(form.phone),
      message: validateRequired(form.message, 'Message'),
    }),
    [form]
  );

  const isValid = useMemo(() => Object.values(errors).every((e) => !e), [errors]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      setTouched({ name: true, email: true, phone: true, message: true });
      showToast({
        type: 'error',
        title: 'Invalid contact details',
        message: 'Please complete all required fields accurately.',
      });
      return;
    }

    setSent(true);
    showToast({
      type: 'success',
      title: 'Demo message logged',
      message: 'Support preview submitted successfully (frontend demo only).',
    });
  };

  return (
    <Section className="py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Badge tone="orange">Support Center (Demo)</Badge>
        <h1 className="tl-h1 mt-2">Contact TechLoop</h1>
        <p className="tl-body mt-1.5">
          Have questions about refurbished grading, warranty demos, or repair estimates? Reach out below.
        </p>

        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Card warm>
              <h2 className="tl-h3">Demo Support Channels</h2>
              <div className="mt-4 space-y-3 text-xs text-[var(--tl-text-secondary)]">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[var(--tl-orange-primary)]" />
                  <span>support-demo@techloop.example</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[var(--tl-orange-primary)]" />
                  <span>+91 80 0000 1000 (Demo Placeholder)</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
                  <span>100 Feet Road, Indiranagar, Bengaluru (Fictional Demo HQ)</span>
                </p>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card padding="lg">
              {sent ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--tl-success)]" />
                  <h2 className="tl-h3 mt-3">Thank you, {form.name}!</h2>
                  <p className="tl-body-sm mt-1.5">
                    Your inquiry preview was validated locally. No message was transmitted to an external server.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-5"
                    onClick={() => {
                      setForm({ name: '', email: '', phone: '', topic: 'order', message: '' });
                      setTouched({});
                      setSent(false);
                    }}
                  >
                    Send Another Demo Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      id="contact-name"
                      label="Full Name"
                      required
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      error={touched.name ? errors.name : ''}
                      placeholder="Your full name"
                    />
                    <Input
                      id="contact-email"
                      label="Email Address"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      error={touched.email ? errors.email : ''}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      id="contact-phone"
                      label="Indian Mobile Number"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      error={touched.phone ? errors.phone : ''}
                      placeholder="10-digit mobile number"
                    />
                    <Select
                      id="contact-topic"
                      label="Topic"
                      value={form.topic}
                      onChange={(e) => updateField('topic', e.target.value)}
                      options={TOPICS}
                    />
                  </div>

                  <Textarea
                    id="contact-message"
                    label="Message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    error={touched.message ? errors.message : ''}
                    placeholder="How can our demo team help you?"
                  />

                  <Button type="submit" disabled={!isValid}>
                    <Send className="h-4 w-4" />
                    <span>Submit Demo Inquiry</span>
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}
