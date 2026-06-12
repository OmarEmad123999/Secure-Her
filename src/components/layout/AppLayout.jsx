import React from 'react';
import { Header } from './Header';

/**
 * AppLayout - Global layout wrapper
 * Provides consistent structure for all pages
 * Includes header, main content area, and footer scaffolding
 */
export function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <Header />

      {/* Main content area */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/90 border-t border-border mt-0">
        <div className="container-base px-6 md:px-8 py-12">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="space-y-3">
              <p className="text-base font-semibold text-text-primary">Secure Her</p>
              <p className="text-sm text-text-secondary">Helping teenage girls build digital confidence in a friendly, secure community.</p>
            </div>
            <div className="flex flex-col gap-3 text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">Platform</span>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">Safety Hub</a>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">Workshop Academy</a>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">Secure Clips</a>
            </div>
            <div className="flex flex-col gap-3 text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">Support</span>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">About Us</a>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">Careers</a>
              <a href="#" className="transition-colors duration-150 hover:text-text-primary">Contact</a>
            </div>
          </div>
          <div className="mt-10 border-t border-border pt-6 text-center text-sm text-text-secondary">
            © 2026 Secure Her. Built for safe, confident digital learning.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AppLayout;
