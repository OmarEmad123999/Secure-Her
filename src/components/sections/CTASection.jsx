import React from 'react';

export function CTASection() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16 md:py-20">
      <div className="container-base px-6 md:px-8 text-center">
        <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
          Ready to Begin?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/90">
          Join thousands of girls building confidence, safety, and digital awareness in a supportive, modern community.
        </p>
        <button
          type="button"
          className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-primary shadow-xl transition-all duration-150 hover:bg-surface hover:shadow-2xl"
        >
          <span aria-hidden="true" className="cta-text-blink">Start Learning Free</span>
          <span className="sr-only">Start Learning Free</span>
        </button>
      </div>
    </section>
  );
}

export default CTASection;
