import React from 'react';
import { Link } from 'react-router-dom';

export function GenericPage({ title, subtitle, description, ctaText, ctaTo }) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-white p-12 shadow-[0_30px_80px_rgba(124,92,252,0.08)]">
          <div className="space-y-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">{title}</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-text-primary leading-tight">{title}</h1>
            <p className="max-w-3xl mx-auto text-lg text-text-secondary leading-relaxed">{subtitle}</p>
            {description && <p className="max-w-2xl mx-auto text-base text-text-secondary/90">{description}</p>}
            {ctaText && ctaTo && (
              <Link
                to={ctaTo}
                className="inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
              >
                {ctaText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GenericPage;
