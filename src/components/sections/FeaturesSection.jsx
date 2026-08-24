import React from 'react';

const features = [
  {
    title: 'Emotional Safety',
    description: 'A judgment-free space where you can express yourself and be heard.',
  },
  {
    title: 'Smart Learning',
    description: 'Interactive scenarios and real-world lessons designed for you.',
  },
  {
    title: 'Confidence Building',
    description: 'Practical tools and insights to strengthen your sense of self.',
  },
  {
    title: 'Expert Support',
    description: 'Content created with educators and mental health professionals.',
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-background py-16 transition-colors dark:bg-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center animate-fade-in">
          <h2 className="mb-4 text-3xl font-bold text-text-primary dark:text-slate-100 md:text-4xl">
            Why Secure Her
          </h2>
          <p className="text-lg text-text-secondary dark:text-slate-300">
            Built with care for your emotional and educational growth.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-xl text-primary dark:bg-primary/15">
                •
              </div>
              <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">
                {feature.title}
              </h3>
              <p className="text-text-secondary dark:text-slate-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
