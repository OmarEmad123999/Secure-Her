import React from 'react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24 lg:py-32">
      <div className="absolute -left-20 top-10 h-44 w-44 rounded-full bg-secondary/20 blur-3xl animate-float"></div>
      <div className="absolute right-0 top-14 h-56 w-56 rounded-full bg-accent/20 blur-3xl"></div>
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-secondary/10 to-transparent" />
      <div className="container-base px-6 md:px-8 relative z-10">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-8 text-center lg:text-left animate-fade-in">
            <p className="inline-flex rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary ring-1 ring-secondary/15">
              Empowering digital safety for every girl
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
              Confident. Safe. Ready for the digital world.
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-text-secondary leading-relaxed">
              Secure Her blends emotional support, cyber awareness, and interactive learning into a premium experience built for teenage girls.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:items-start">
              <button className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full text-sm font-semibold transition-all duration-150 shadow-lg hover:shadow-xl">
                Start Your Journey
              </button>
              <button className="text-sm font-semibold text-text-primary ring-1 ring-border rounded-full px-6 py-3 hover:bg-surface transition-colors duration-150">
                Learn how it works
              </button>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-border bg-white/90 p-6 shadow-[0_24px_80px_rgba(108,99,255,0.12)] animate-fade-in">
            <div className="absolute -top-8 right-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary shadow-lg">
              <span className="text-2xl">🛡️</span>
            </div>
            <div className="space-y-6 pt-6">
              <div className="rounded-3xl bg-gradient-to-r from-primary to-secondary p-6 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-primary-light opacity-90">Interactive Spotlight</p>
                <h2 className="mt-4 text-2xl font-bold">Digital safety practice made personal</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-surface p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1">
                  <p className="text-sm font-semibold text-text-primary">Scenario builder</p>
                  <p className="text-sm text-text-secondary">Explore guided safety decisions with gentle feedback.</p>
                </div>
                <div className="rounded-3xl bg-surface p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1">
                  <p className="text-sm font-semibold text-text-primary">Confidence boost</p>
                  <p className="text-sm text-text-secondary">Track your progress and feel safer in online spaces.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
