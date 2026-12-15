import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Container } from './Container';
import Logo from '../ui/Logo';
import { useMarketplace } from '../../context/MarketplaceContext';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Buy', to: '/buy' },
  { label: 'Sell', to: '/sell' },
  { label: 'Repair', to: '/repair' },
  { label: 'Store Locator', to: '/stores' },
  { label: 'About', to: '/about' },
];

const SUPPORT_LINKS = [
  { label: 'Help & Contact', to: '/contact' },
  { label: 'Warranty Policy (Demo)', to: '/about' },
  { label: '7-Day Return Info', to: '/about' },
  { label: 'Find a Store', to: '/stores' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', icon: Instagram, href: '#instagram' },
  { label: 'YouTube', icon: Youtube, href: '#youtube' },
  { label: 'X / Twitter', icon: Twitter, href: '#twitter' },
  { label: 'LinkedIn', icon: Linkedin, href: '#linkedin' },
];

export default function Footer() {
  const { showToast } = useMarketplace();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);

    if (!cleaned) {
      setEmailError('Please enter your email address.');
      return;
    }
    if (!valid) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    setEmail('');
    showToast({
      type: 'success',
      title: 'Subscribed to TechLoop updates',
      message: `Demo confirmation sent for ${cleaned}.`,
    });
  };

  return (
    <footer className="bg-[var(--tl-footer-dark)] text-slate-300">
      <Container className="py-8 sm:py-9">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              Certified refurbished smartphones, laptops, and accessories tested through 32 quality
              checkpoints. Better tech for you, longer life for the planet.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast({
                      type: 'info',
                      title: `${label} (Demo)`,
                      message: 'Social channels are placeholder links in this frontend demo.',
                    });
                  }}
                  aria-label={label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/70 text-slate-300 transition-colors hover:border-[var(--tl-orange-primary)] hover:bg-[var(--tl-orange-primary)] hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-[var(--tl-orange-secondary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-[var(--tl-orange-secondary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Get curated deals on certified refurbished tech and exclusive trade-in bonus alerts.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="Enter your email"
                  aria-label="Newsletter email address"
                  className="w-full rounded-full border border-slate-700 bg-slate-800/90 px-4 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[var(--tl-orange-primary)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--tl-orange-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--tl-orange-hover)] cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              {emailError && (
                <p className="mt-1.5 text-xs text-orange-400">{emailError}</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} TechLoop. All rights reserved. (Demo Showcase)</p>
          <div className="flex items-center gap-5">
            <Link
              to="/about#privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/about#terms"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
