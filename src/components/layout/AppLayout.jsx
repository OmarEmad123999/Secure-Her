import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from './Header';
import ScrollToTop from './ScrollToTop';

/*
 * AppLayout
 * Global layout wrapper — Header, main content, Footer.
 *
 * Footer links use react-router-dom <Link> for all internal routes
 * so navigation is client-side (no full-page reload).
 *
 * Routes used here must match exactly what is defined in App.jsx:
 *   /            HomePage
 *   /safety-hub  SafetyHubPage
 *   /workshop-academy  WorkshopAcademyPage
 *   /secure-clips  SecureClipsPage
 *   /about  AboutPage
 *   /interactive-scenarios  InteractiveScenariosPage
 *
 * "Careers" and "Contact" have no dedicated route in this project,
 * so they link to /about which is the closest existing destination.
 */

const platformLinks = [
  { label: 'Safety Hub',            to: '/safety-hub' },
  { label: 'Workshop Academy',      to: '/workshop-academy' },
  { label: 'Secure Clips',          to: '/secure-clips' },
  { label: 'Interactive Scenarios', to: '/interactive-scenarios' },
];

const supportLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Careers',  to: '/about' },
  { label: 'Contact',  to: '/about' },
];

export function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <ScrollToTop />

      <main className="flex-grow">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border bg-white transition-colors dark:border-slate-800 dark:bg-slate-950">
        <div className="container-base px-6 py-12 md:px-8">

          {/*
           * Three-column grid.
           * Single column on mobile (< md), three columns on md+.
           * gap-8 on mobile so columns breathe vertically.
           */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">

            {/* Brand column */}
            <div className="space-y-3">
              <p className="text-base font-semibold text-text-primary dark:text-slate-100">
                Secure Her
              </p>
              <p className="max-w-xs text-sm leading-relaxed text-text-secondary dark:text-slate-400">
                Helping teenage girls build digital confidence in a friendly, secure community.
              </p>
            </div>

            {/* Platform column */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-text-primary dark:text-slate-100">
                Platform
              </p>
              <ul className="space-y-2.5">
                {platformLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-ring rounded dark:text-slate-300 dark:hover:text-primary-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support column */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-text-primary dark:text-slate-100">
                Support
              </p>
              <ul className="space-y-2.5">
                {supportLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-ring rounded dark:text-slate-300 dark:hover:text-primary-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar — divider + copyright */}
          <div className="mt-10 border-t border-border pt-6 dark:border-slate-800">
            <p className="text-center text-sm text-text-tertiary dark:text-slate-500">
              © 2026 Secure Her. Built for safe, confident digital learning.
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default AppLayout;
