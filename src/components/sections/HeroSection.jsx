import React from 'react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-16 transition-colors dark:bg-slate-950 md:py-24 lg:py-32">
      <div className="absolute -left-20 top-10 h-44 w-44 rounded-full bg-secondary/20 blur-3xl animate-float" />
      <div className="absolute right-0 top-14 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-secondary/10 to-transparent dark:from-secondary/5" />

      <div className="container-base relative z-10 px-6 md:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8 text-center animate-fade-in lg:text-left">
            <p className="inline-flex rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary ring-1 ring-secondary/15 dark:bg-secondary/15 dark:ring-secondary/25">
              Empowering digital safety for every girl
            </p>
            <h1 className="text-4xl font-bold leading-tight text-text-primary dark:text-slate-50 md:text-5xl lg:text-6xl">
              Confident. Safe. Ready for the digital world.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-text-secondary dark:text-slate-300 md:text-xl">
              Secure Her blends emotional support, cyber awareness, and interactive learning into a
              premium experience built for teenage girls.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:items-start">
              <button className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:bg-secondary hover:shadow-xl">
                <span aria-hidden="true" className="cta-text-blink">Start Your Journey</span>
                <span className="sr-only">Start Your Journey</span>
              </button>
              <button className="rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-text-primary ring-1 ring-border transition-colors duration-150 hover:bg-surface dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                Learn how it works
              </button>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-border bg-white/90 p-6 shadow-[0_24px_80px_rgba(108,99,255,0.12)] animate-fade-in transition-colors dark:border-slate-800 dark:bg-slate-900/90">
            <div className="absolute -top-8 right-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary shadow-lg dark:bg-primary/20">
              <span className="text-2xl">🛡️</span>
            </div>
            <div className="space-y-6 pt-6">
              <div className="rounded-3xl bg-gradient-to-r from-primary to-secondary p-6 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-primary-light opacity-90">Interactive Spotlight</p>
                <h2 className="mt-4 text-2xl font-bold text-white">Digital safety practice made personal</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-surface p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1 dark:bg-slate-800/70">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">Scenario builder</p>
                  <p className="text-sm text-text-secondary dark:text-slate-300">Explore guided safety decisions with gentle feedback.</p>
                </div>
                <div className="rounded-3xl bg-surface p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1 dark:bg-slate-800/70">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">Confidence boost</p>
                  <p className="text-sm text-text-secondary dark:text-slate-300">Track your progress and feel safer in online spaces.</p>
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
