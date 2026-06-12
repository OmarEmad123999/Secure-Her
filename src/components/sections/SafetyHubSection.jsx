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
    <section className="bg-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Safety Hub preview</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">A welcoming hub for safer digital choices</h2>
          <p className="mt-4 text-lg text-text-secondary">Stay informed and feel confident with easy, positive guidance at every step.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {hubs.map((item, index) => (
            <div key={index} className="group rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 h-12 w-12 rounded-3xl bg-secondary/10 text-secondary grid place-items-center text-xl">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SafetyHubSection;
