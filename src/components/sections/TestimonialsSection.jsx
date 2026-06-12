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
    <section className="bg-background py-16 md:py-24">
      <div className="container-base px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 animate-fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Trusted voices</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">Young women are finding calm confidence</h2>
          <p className="mt-4 text-lg text-text-secondary">Real feedback from learners who love the gentle, empowering approach.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div key={index} className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <p className="text-base leading-relaxed text-text-secondary">“{item.quote}”</p>
              <p className="mt-6 font-semibold text-text-primary">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
