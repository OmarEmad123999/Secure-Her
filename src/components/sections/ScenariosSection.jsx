import React from 'react';

export function ScenariosSection() {
  return (
    <section className="bg-gradient-to-b from-white to-background py-16 transition-colors dark:from-slate-900 dark:to-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6 animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary/80 dark:text-secondary/90">
              Interactive Scenarios
            </p>
            <h2 className="text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
              Practice real conversations with calm, confident support
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-text-secondary dark:text-slate-300">
              Run through real-world digital choices, get guided feedback, and build stronger safety
              habits in a safe space.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.2em] text-secondary dark:text-secondary/80">Scenario labs</p>
                <p className="mt-3 font-semibold text-text-primary dark:text-slate-100">Healthy responses</p>
              </div>
              <div className="rounded-[1.75rem] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.2em] text-secondary dark:text-secondary/80">Interactive practice</p>
                <p className="mt-3 font-semibold text-text-primary dark:text-slate-100">Build confidence step by step</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-[0_24px_80px_rgba(124,92,252,0.12)] animate-fade-in transition-colors dark:border dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-[1.75rem] border border-border bg-secondary/5 p-5 transition-colors dark:border-slate-700 dark:bg-secondary/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-secondary">Scenario Preview</p>
                  <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">A friendly prompt for thoughtful responses.</p>
                </div>
                <div className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-primary shadow-sm dark:bg-slate-800 dark:text-primary-light">
                  Live
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl bg-white p-5 shadow-sm transition-colors dark:bg-slate-800">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">A classmate asks for your password.</p>
                  <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">Choose a safe boundary and keep your data secure.</p>
                </div>
                <div className="rounded-3xl bg-white p-5 shadow-sm transition-colors dark:bg-slate-800">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">A group chat topic feels uncomfortable.</p>
                  <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">Learn how to respond confidently and kindly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScenariosSection;
