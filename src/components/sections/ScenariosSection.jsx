import React from 'react';

export function ScenariosSection() {
  return (
    <section className="bg-gradient-to-b from-white to-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary/80">Interactive Scenarios</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-text-primary">Practice real conversations with calm, confident support</h2>
            <p className="max-w-xl text-lg text-text-secondary leading-relaxed">Run through real-world digital choices, get guided feedback, and build stronger safety habits in a safe space.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <p className="text-sm text-secondary uppercase tracking-[0.2em]">Scenario labs</p>
                <p className="mt-3 text-text-primary font-semibold">Healthy responses</p>
              </div>
              <div className="rounded-[1.75rem] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <p className="text-sm text-secondary uppercase tracking-[0.2em]">Interactive practice</p>
                <p className="mt-3 text-text-primary font-semibold">Build confidence step by step</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-[0_24px_80px_rgba(124,92,252,0.12)] animate-fade-in">
            <div className="rounded-[1.75rem] border border-border bg-secondary/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-secondary">Scenario Preview</p>
                  <p className="mt-2 text-sm text-text-secondary">A friendly prompt for thoughtful responses.</p>
                </div>
                <div className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-primary shadow-sm">Live</div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-text-primary">A classmate asks for your password.</p>
                  <p className="mt-2 text-sm text-text-secondary">Choose a safe boundary and keep your data secure.</p>
                </div>
                <div className="rounded-3xl bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-text-primary">A group chat topic feels uncomfortable.</p>
                  <p className="mt-2 text-sm text-text-secondary">Learn how to respond confidently and kindly.</p>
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
