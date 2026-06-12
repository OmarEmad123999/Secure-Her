import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Safety Hub', to: '/safety-hub' },
  { label: 'Interactive Scenarios', to: '/interactive-scenarios' },
  { label: 'Workshop Academy', to: '/workshop-academy' },
  { label: 'Secure Clips', to: '/secure-clips' },
  { label: 'About Us', to: '/about' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border shadow-sm">
      <div className="container-base px-6 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Secure Her" className="h-12 md:h-14 w-auto" />
          <div className="flex flex-col leading-tight">
            <span className="text-base md:text-lg font-semibold text-text-primary">Secure Her</span>
            <span className="text-xs md:text-sm text-text-secondary">Digital Safety Platform</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-150 ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-text-secondary hover:text-text-primary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/safety-hub"
          className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
        >
          Start Learning
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
