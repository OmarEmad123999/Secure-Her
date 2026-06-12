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
    <section className="py-16 md:py-24 bg-background">
      <div className="container-base px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Why Secure Her
          </h2>
          <p className="text-lg text-text-secondary">
            Built with care for your emotional and educational growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 bg-white rounded-[1.75rem] border border-border shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-primary/10 text-primary grid place-items-center text-xl">
                •
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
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
