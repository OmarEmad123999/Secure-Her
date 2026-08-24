import React from 'react';

const hubs = [
  {
    title: 'Trusted resources',
    description: 'Curated guides on privacy, identity, and safe social habits.',
  },
  {
    title: 'Confidence check-ins',
    description: 'Gentle support tools designed for emotional clarity.',
  },
  {
    title: 'Safety tools',
    description: 'Simple practices for protecting your online presence.',
  },
];

export function SafetyHubSection() {
  return (
    <section className="bg-background py-16 transition-colors dark:bg-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">Safety Hub preview</p>
          <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
            A welcoming hub for safer digital choices
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-slate-300">
            Stay informed and feel confident with easy, positive guidance at every step.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {hubs.map((item, index) => (
            <div
              key={index}
              className="group rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-3xl bg-secondary/10 text-xl text-secondary dark:bg-secondary/15">
                {index + 1}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">{item.title}</h3>
              <p className="leading-relaxed text-text-secondary dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SafetyHubSection;
