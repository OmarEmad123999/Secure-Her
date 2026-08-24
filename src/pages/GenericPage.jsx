import React from 'react';
import { Link } from 'react-router-dom';

export function GenericPage({ title, subtitle, description, ctaText, ctaTo }) {
  return (
    <section className="bg-background py-16 transition-colors dark:bg-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-white p-12 shadow-[0_30px_80px_rgba(124,92,252,0.08)] transition-colors dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-6 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Secure Her
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-text-primary dark:text-slate-100 md:text-5xl">{title}</h1>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-text-secondary dark:text-slate-400">{subtitle}</p>
            {description && (
              <p className="mx-auto max-w-2xl text-base text-text-secondary dark:text-slate-400">{description}</p>
            )}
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
