import React from 'react';

const testimonials = [
  {
    quote: 'Secure Her helped me feel more sure of what to say online and how to stay safe without feeling scared.',
    name: 'Maya, 16',
  },
  {
    quote: 'The stories were kind and clear. I liked how it showed real choices instead of just rules.',
    name: 'Ayesha, 15',
  },
  {
    quote: 'I feel more confident asking for help and trusting my instincts on social media.',
    name: 'Leila, 17',
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-background py-16 transition-colors dark:bg-slate-950 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
            Trusted voices
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
            Young women are finding calm confidence
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-slate-300">
            Real feedback from learners who love the gentle, empowering approach.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-base leading-relaxed text-text-secondary dark:text-slate-300">"{item.quote}"</p>
              <p className="mt-6 font-semibold text-text-primary dark:text-slate-100">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
