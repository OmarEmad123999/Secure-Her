import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/logo-transparent.svg';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { label: 'Home',                  to: '/' },
  { label: 'Safety Hub',            to: '/safety-hub' },
  { label: 'Interactive Scenarios', to: '/interactive-scenarios' },
  { label: 'Workshop Academy',      to: '/workshop-academy' },
  { label: 'Secure Clips',          to: '/secure-clips' },
  { label: 'About Us',              to: '/about' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/80 shadow-sm backdrop-blur-xl transition-colors dark:border-slate-800 dark:bg-slate-950/80">

      {/* ── Main toolbar ── */}
      <div className="container-base flex items-center justify-between gap-2 px-4 py-3 sm:px-6 md:px-8 md:py-4">

        {/*
         * Left: logo + brand name
         * Wrapped in NavLink so the whole logo area is one focusable link.
         * min-w-0 + shrink allows it to yield space to the right group.
         */}
        <NavLink
          to="/"
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
          aria-label="Secure Her — go to homepage"
          onClick={closeMobile}
        >
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="h-9 w-auto shrink-0 sm:h-11 md:h-12"
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-semibold text-text-primary dark:text-slate-100 sm:text-base md:text-lg">
              Secure Her
            </span>
            {/* Subtitle hidden on the narrowest phones to prevent overflow */}
            <span className="hidden truncate text-xs text-text-secondary dark:text-slate-400 sm:block md:text-sm">
              Digital Safety Platform
            </span>
          </div>
        </NavLink>

        {/* Centre: desktop navigation — only visible on lg+ */}
        <nav
          className="hidden items-center gap-5 text-sm font-medium lg:flex xl:gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'border-b-2 border-primary pb-1 text-primary'
                    : 'text-text-secondary hover:text-text-primary dark:text-slate-400 dark:hover:text-slate-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/*
         * Right: theme toggle + CTA + hamburger
         * shrink-0 prevents this group from being squeezed.
         */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Theme toggle — always visible */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-text-primary transition-colors hover:border-primary hover:text-primary focus-ring dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-primary sm:h-10 sm:w-10"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className="text-base leading-none sm:text-lg" aria-hidden="true">
              {theme === 'dark' ? '☀' : '☾'}
            </span>
          </button>

          {/*
           * Primary CTA.
           * Hidden on 320–374px (fits nothing next to toggle + hamburger).
           * Visible from 375px upward as a compact pill.
           * Expands to the full label on sm+.
           */}
          <NavLink
            to="/safety-hub"
            className="hidden min-[375px]:inline-flex items-center rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md focus-ring sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span aria-hidden="true" className="cta-text-blink hidden sm:inline">Start Learning</span>
            <span aria-hidden="true" className="cta-text-blink sm:hidden">Start</span>
            <span className="sr-only">Start Learning</span>
          </NavLink>

          {/*
           * Hamburger — visible on mobile/tablet, hidden on lg+.
           * Controls the mobile nav panel below.
           */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-text-primary transition-colors hover:border-primary hover:text-primary focus-ring dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── Mobile nav panel ── */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          role="navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
        >
          <nav className="container-base flex flex-col px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `border-b border-border py-3.5 text-sm font-medium transition-colors duration-150 last:border-0 dark:border-slate-800 ${
                    isActive
                      ? 'text-primary'
                      : 'text-text-secondary hover:text-text-primary dark:text-slate-400 dark:hover:text-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* CTA repeated inside mobile menu for easy access */}
            <NavLink
              to="/safety-hub"
              onClick={closeMobile}
              className="mt-4 flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-sm focus-ring"
            >
              <span aria-hidden="true" className="cta-text-blink">Start Learning</span>
              <span className="sr-only">Start Learning</span>
            </NavLink>
          </nav>
        </div>
      )}

    </header>
  );
}

export default Header;
