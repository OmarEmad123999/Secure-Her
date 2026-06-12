import React from 'react';

export function ResourcesSection() {
  return (
    <section className="bg-gradient-to-b from-secondary/10 via-background to-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Resources</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">Everything you need to feel supported online</h2>
          <p className="mt-4 text-lg text-text-secondary">Quick guides, nurturing prompts, and thoughtful tips for every digital moment.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-border">
            <h3 className="text-xl font-semibold text-text-primary mb-3">Privacy checklist</h3>
            <p className="text-text-secondary leading-relaxed">Step-by-step help to keep your accounts and messages private.</p>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-border">
            <h3 className="text-xl font-semibold text-text-primary mb-3">Emotional prompts</h3>
            <p className="text-text-secondary leading-relaxed">Reflective questions for feeling stronger in online moments.</p>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-border">
            <h3 className="text-xl font-semibold text-text-primary mb-3">Quick safety tips</h3>
            <p className="text-text-secondary leading-relaxed">Short reminders for choosing calm, safe actions every day.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResourcesSection;
