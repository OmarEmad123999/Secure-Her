import React from 'react';
import { Link } from 'react-router-dom';

const topics = [
  {
    icon: '🔒',
    title: 'Online Privacy',
    description: 'Keep personal details private and learn how to manage sharing settings safely.',
  },
  {
    icon: '🛡️',
    title: 'Cyberbullying',
    description: 'Recognize harmful behavior online and find calm ways to protect yourself.',
  },
  {
    icon: '📱',
    title: 'Social Media Safety',
    description: 'Understand friend requests, messaging boundaries, and healthy social habits.',
  },
  {
    icon: '🎭',
    title: 'Scams & Fake Accounts',
    description: 'Spot suspicious profiles and avoid tricks used to steal information.',
  },
  {
    icon: '🔑',
    title: 'Password Security',
    description: 'Create strong passwords and use secure tools to keep accounts protected.',
  },
  {
    icon: '🌐',
    title: 'Digital Footprint',
    description: 'Learn how your online actions shape your identity and reputation over time.',
  },
];

const guides = [
  {
    title: 'Recognizing Red Flags Online',
    description: 'Identify warning signs and trust your instincts when something feels off.',
  },
  {
    title: 'Creating Strong Passwords',
    description: 'Build secure credentials using easy rules that protect your accounts.',
  },
  {
    title: 'Protecting Personal Information',
    description: 'Learn which details are private and how to keep them safe online.',
  },
  {
    title: 'Safe Social Media Habits',
    description: 'Post with confidence, choose trusted friends, and respect your boundaries.',
  },
];

const tips = [
  'Never share personal information publicly.',
  'Enable two-factor authentication whenever possible.',
  'Verify unknown accounts before interacting.',
];

export function SafetyHubPage() {
  return (
    <div className="space-y-20 bg-background transition-colors dark:bg-slate-950">
      {/* ── Hero ── */}
      <section className="bg-background py-20 transition-colors dark:bg-slate-950 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-8">
              <div className="inline-flex rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary ring-1 ring-secondary/20 dark:bg-secondary/15 dark:ring-secondary/25">
                Learn from clear, trusted guidance
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-text-primary dark:text-slate-50 md:text-5xl lg:text-6xl">
                Learn How to Stay Safe Online
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-text-secondary dark:text-slate-300 md:text-xl">
                Practical guidance to help teenage girls navigate the digital world confidently and safely.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#featured-topics"
                  className="inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Explore Topics
                </a>
                <Link
                  to="/interactive-scenarios"
                  className="focus-ring inline-flex rounded-full border border-border bg-white px-8 py-3 text-sm font-semibold text-text-primary transition hover:bg-surface dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <span aria-hidden="true" className="cta-text-blink">Try Interactive Scenarios</span>
                  <span className="sr-only">Try Interactive Scenarios</span>
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-white p-8 shadow-[0_30px_80px_rgba(124,92,252,0.12)] transition-colors dark:border-slate-800 dark:bg-slate-900">
              <div className="rounded-[1.75rem] bg-gradient-to-r from-primary/15 to-secondary/15 p-6 dark:from-primary/10 dark:to-secondary/10">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">Safety Hub Overview</p>
                <h2 className="mt-5 text-2xl font-semibold text-text-primary dark:text-slate-100">
                  Build confident digital habits with calm, friendly lessons.
                </h2>
                <p className="mt-4 leading-relaxed text-text-secondary dark:text-slate-300">
                  Explore practical topics, learn through trusted guides, and practice what you've
                  learned with interactive support.
                </p>
              </div>
              <div className="mt-8 grid gap-4">
                <div className="rounded-3xl bg-surface p-5 shadow-sm dark:bg-slate-800/60">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">For everyday online choices</p>
                  <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
                    Understand safe habits for social media, messaging, and account privacy.
                  </p>
                </div>
                <div className="rounded-3xl bg-surface p-5 shadow-sm dark:bg-slate-800/60">
                  <p className="text-sm font-semibold text-text-primary dark:text-slate-100">Clear steps, not overwhelm</p>
                  <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
                    Short, supportive advice that keeps learning calm and easy to follow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Topics ── */}
      <section
        id="featured-topics"
        className="bg-gradient-to-b from-white via-background to-background py-20 transition-colors dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 md:py-28"
      >
        <div className="container-base px-6 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
              Featured Topics
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
              Essential safety categories for every young woman
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary dark:text-slate-300">
              Explore the core digital safety topics that help you stay secure and confident online.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <div
                key={topic.title}
                className="group rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-2xl text-primary transition duration-200 group-hover:bg-primary/15 dark:bg-primary/15">
                  {topic.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-text-primary dark:text-slate-100">{topic.title}</h3>
                <p className="leading-relaxed text-text-secondary dark:text-slate-300">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guides ── */}
      <section className="bg-background py-20 transition-colors dark:bg-slate-950 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
              Popular Guides
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
              Guides designed for real online moments
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary dark:text-slate-300">
              Short, practical lessons that help you spot danger and take safer actions.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {guides.map((guide) => (
              <div
                key={guide.title}
                className="rounded-[2rem] border border-border bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Guide</p>
                <h3 className="mt-4 text-2xl font-semibold text-text-primary dark:text-slate-100">{guide.title}</h3>
                <p className="mt-4 leading-relaxed text-text-secondary dark:text-slate-300">{guide.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tips ── */}
      <section className="bg-gradient-to-b from-white via-background to-background py-20 transition-colors dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-white p-10 shadow-[0_30px_80px_rgba(124,92,252,0.08)] transition-colors dark:border-slate-800 dark:bg-slate-900">
            <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_0.75fr]">
              <div className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
                  Quick Safety Tips
                </p>
                <h2 className="text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
                  Helpful reminders you can use today
                </h2>
                <p className="text-lg leading-relaxed text-text-secondary dark:text-slate-300">
                  These tip cards are easy to scan and built to support safe, smart choices.
                </p>
              </div>
              <div className="grid gap-4">
                {tips.map((tip) => (
                  <button
                    key={tip}
                    className="rounded-[1.75rem] border border-border bg-surface p-5 text-left text-text-primary transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-primary/30 dark:hover:bg-primary/10"
                  >
                    <span className="block text-lg font-semibold">{tip}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-primary/10 via-background to-secondary/10 py-20 transition-colors dark:from-primary/5 dark:via-slate-950 dark:to-secondary/5 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-white p-12 text-center shadow-[0_30px_80px_rgba(124,92,252,0.08)] transition-colors dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70 dark:text-secondary/80">
              Learn &amp; Practice
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-text-primary dark:text-slate-100 md:text-4xl">
              Continue your safety journey with interactive practice
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary dark:text-slate-300">
              Apply what you learn in scenarios designed to make digital safety feel clear and confident.
            </p>
            <Link
              to="/interactive-scenarios"
              className="focus-ring mt-8 inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-10 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span aria-hidden="true" className="cta-text-blink">Try Interactive Scenarios</span>
              <span className="sr-only">Try Interactive Scenarios</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SafetyHubPage;
