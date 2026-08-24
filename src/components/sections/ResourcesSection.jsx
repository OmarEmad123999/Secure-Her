import React from 'react';

export function ResourcesSection() {
  return (
    <section className="bg-gradient-to-b from-secondary/10 via-background to-background py-16 transition-colors dark:from-secondary/5 dark:via-slate-950 dark:to-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
            Resources
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
            Everything you need to feel supported online
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-slate-300">
            Quick guides, nurturing prompts, and thoughtful tips for every digital moment.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">Privacy checklist</h3>
            <p className="leading-relaxed text-text-secondary dark:text-slate-300">
              Step-by-step help to keep your accounts and messages private.
            </p>
          </div>
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">Emotional prompts</h3>
            <p className="leading-relaxed text-text-secondary dark:text-slate-300">
              Reflective questions for feeling stronger in online moments.
            </p>
          </div>
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">Quick safety tips</h3>
            <p className="leading-relaxed text-text-secondary dark:text-slate-300">
              Short reminders for choosing calm, safe actions every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResourcesSection;
