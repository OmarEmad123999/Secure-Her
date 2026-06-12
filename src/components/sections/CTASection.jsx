import React from 'react';

export function CTASection() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16 md:py-20">
      <div className="container-base px-6 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Begin?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join thousands of girls building confidence, safety, and digital awareness in a supportive, modern community.
        </p>
        <button className="bg-white hover:bg-surface text-primary font-semibold px-8 py-3 rounded-full transition-all duration-150 shadow-xl hover:shadow-2xl inline-block">
          Start Learning Free
        </button>
      </div>
    </section>
  );
}

export default CTASection;
