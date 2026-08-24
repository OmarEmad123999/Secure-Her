import React from 'react';

export function SecureClipsSection() {
  return (
    <section className="bg-gradient-to-b from-white to-background py-16 transition-colors dark:from-slate-900 dark:to-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_rgba(124,92,252,0.14)] animate-fade-in transition-colors dark:border dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary/80 dark:text-secondary/90">
              Secure clips
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
              Short stories to make safety feel simple
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary dark:text-slate-300">
              Bite-size videos and prompts help every learner understand boundaries, trust, and
              online safety with a calm, clear voice.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-secondary/5 p-5 dark:bg-secondary/10">
                <p className="text-sm font-semibold text-secondary">Empathy highlights</p>
                <p className="mt-2 text-text-secondary dark:text-slate-300">Real scenarios that model safe communication.</p>
              </div>
              <div className="rounded-[1.75rem] bg-secondary/5 p-5 dark:bg-secondary/10">
                <p className="text-sm font-semibold text-secondary">Quick takeaways</p>
                <p className="mt-2 text-text-secondary dark:text-slate-300">Actionable tips you can use right away.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 animate-fade-in">
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-secondary dark:text-secondary/80">Clip preview</p>
              <h3 className="mt-3 text-xl font-semibold text-text-primary dark:text-slate-100">
                How to set online boundaries with friends
              </h3>
              <p className="mt-3 text-text-secondary dark:text-slate-300">A calm walkthrough of what to say and when to pause.</p>
            </div>
            <div className="rounded-[2rem] border border-primary/10 bg-primary/5 p-6 shadow-sm transition-colors dark:border-primary/15 dark:bg-primary/10">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Trusted guide</p>
              <h3 className="mt-3 text-xl font-semibold text-text-primary dark:text-slate-100">
                Support your peace of mind
              </h3>
              <p className="mt-3 text-text-secondary dark:text-slate-300">
                Explore short lessons made for real teenage experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SecureClipsSection;
