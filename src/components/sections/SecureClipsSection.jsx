import React from 'react';

export function SecureClipsSection() {
  return (
    <section className="bg-gradient-to-b from-white to-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_rgba(124,92,252,0.14)] animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary/80">Secure clips</p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">Short stories to make safety feel simple</h2>
            <p className="mt-4 text-lg text-text-secondary leading-relaxed">Bite-size videos and prompts help every learner understand boundaries, trust, and online safety with a calm, clear voice.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-secondary/5 p-5">
                <p className="text-sm font-semibold text-secondary">Empathy highlights</p>
                <p className="mt-2 text-text-secondary">Real scenarios that model safe communication.</p>
              </div>
              <div className="rounded-[1.75rem] bg-secondary/5 p-5">
                <p className="text-sm font-semibold text-secondary">Quick takeaways</p>
                <p className="mt-2 text-text-secondary">Actionable tips you can use right away.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 animate-fade-in">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-border">
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Clip preview</p>
              <h3 className="mt-3 text-xl font-semibold text-text-primary">How to set online boundaries with friends</h3>
              <p className="mt-3 text-text-secondary">A calm walkthrough of what to say and when to pause.</p>
            </div>
            <div className="rounded-[2rem] bg-primary/5 p-6 shadow-sm border border-primary/10">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Trusted guide</p>
              <h3 className="mt-3 text-xl font-semibold text-text-primary">Support your peace of mind</h3>
              <p className="mt-3 text-text-secondary">Explore short lessons made for real teenage experiences.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SecureClipsSection;
