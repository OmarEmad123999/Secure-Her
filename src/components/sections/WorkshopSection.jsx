import React from 'react';

const workshops = [
  {
    title: 'Guided stories',
    subtitle: 'Feelings, boundaries, and safe choices.',
  },
  {
    title: 'Self-care prompts',
    subtitle: 'Tools to reflect and stay grounded online.',
  },
  {
    title: 'Community confidence',
    subtitle: 'Connect with ideas that support your voice.',
  },
];

export function WorkshopSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Workshop previews</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">Learn through guided stories and gentle reflection</h2>
          <p className="mt-4 text-lg text-text-secondary">Every workshop blends tech safety with emotional awareness in a warm, easy-to-follow format.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {workshops.map((item, index) => (
            <div key={index} className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">Lesson {index + 1}</div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkshopSection;
