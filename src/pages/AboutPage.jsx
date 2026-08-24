import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Lock,
  Radar,
  Shield,
  Sparkles,
  Users,
  Wifi,
  Zap,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const beliefs = [
  {
    icon: Shield,
    title: 'Safety First',
    description:
      'Every feature should have a meaningful purpose in improving personal safety.',
    accent: 'primary',
  },
  {
    icon: Sparkles,
    title: 'Empowerment',
    description:
      'Technology should give women more confidence and control, not create fear.',
    accent: 'secondary',
  },
  {
    icon: Zap,
    title: 'Accessibility',
    description:
      'Safety tools should be simple and accessible to as many people as possible.',
    accent: 'accent',
  },
  {
    icon: Users,
    title: 'Community',
    description:
      'Real safety is strengthened when people support and look out for one another.',
    accent: 'primary',
  },
  {
    icon: Lock,
    title: 'Privacy',
    description:
      'Users should have control over their personal information and safety data.',
    accent: 'secondary',
  },
];

const differentiators = [
  {
    icon: Wifi,
    title: 'Technology',
    description: 'Practical digital tools designed to feel reliable, intuitive, and fast when they matter most.',
  },
  {
    icon: Radar,
    title: 'Prevention',
    description: 'Features shaped around awareness and early action, not only what happens after a crisis begins.',
  },
  {
    icon: Shield,
    title: 'Emergency Support',
    description: 'Thoughtful support flows that can help users act quickly during potentially unsafe situations.',
  },
  {
    icon: CheckCircle2,
    title: 'Awareness',
    description: 'Clear guidance that helps women make more informed everyday safety decisions.',
  },
  {
    icon: HeartHandshake,
    title: 'Community',
    description: 'A human-centered approach that recognizes safety is stronger when people look out for each other.',
  },
  {
    icon: Sparkles,
    title: 'User-Centered Design',
    description: 'A product experience built around clarity, trust, accessibility, and emotional reassurance.',
  },
];

const accentClasses = {
  primary: 'bg-primary/10 text-primary border-primary/15',
  secondary: 'bg-secondary/10 text-secondary border-secondary/15',
  accent: 'bg-accent/10 text-accent border-accent/15',
};

export function AboutPage() {
  const navigate = useNavigate();

  const scrollToMission = () => {
    document.getElementById('our-mission')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-background min-h-screen overflow-hidden transition-colors dark:bg-slate-950">
      <section className="relative border-b border-border bg-white transition-colors dark:border-slate-800 dark:bg-slate-950">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary/10 blur-[110px] animate-float" />
          <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-secondary/10 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="container-base px-6 md:px-8 py-20 md:py-28 lg:py-32 relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl animate-slide-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                <Shield size={14} />
                About Secure Her
              </div>

              <h1 className="mt-6 text-display max-w-3xl">
                Technology That Protects. A Community That Cares.
              </h1>

              <p className="mt-6 max-w-2xl text-lg md:text-xl text-text-secondary leading-relaxed">
                Secure Her is built to help women feel safer, more connected, and more
                confident in their everyday lives.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button size="xl" onClick={scrollToMission} className="group">
                  Discover Our Mission
                  <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="secondary"
                  size="xl"
                  onClick={() => navigate('/safety-hub')}
                >
                  Explore the Platform
                </Button>
              </div>
            </div>

            <div className="relative w-full max-w-xl animate-fade-in lg:justify-self-end">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/10 blur-2xl" />
              <Card className="relative border-white/60 bg-white/80 p-5 shadow-xl backdrop-blur-xl transition-colors dark:border-slate-800 dark:bg-slate-900/85 md:p-6">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-br from-[#F7F5FF] via-white to-[#FFF5F8] p-6 transition-colors dark:border-slate-800 dark:bg-slate-950 md:p-8">
                  <div className="absolute right-6 top-6 h-20 w-20 rounded-full border border-primary/10 bg-primary/10 blur-2xl" />
                  <div className="absolute left-8 bottom-8 h-16 w-16 rounded-full border border-secondary/10 bg-secondary/10 blur-xl" />

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/80 px-5 py-4 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900/90">
                      <div>
                        <p className="text-caption">Connected support</p>
                        <p className="font-semibold text-text-primary dark:text-slate-100">Designed for confidence</p>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Users size={22} />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-border bg-white/75 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/90">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                          <Radar size={20} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-text-primary dark:text-slate-100">Awareness</h3>
                        <p className="mt-2 text-sm text-text-secondary dark:text-slate-400">
                          Practical safety thinking supported by thoughtful product design.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-border bg-white/75 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/90 sm:translate-y-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                          <HeartHandshake size={20} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-text-primary dark:text-slate-100">Community</h3>
                        <p className="mt-2 text-sm text-text-secondary dark:text-slate-400">
                          Safety feels stronger when care, communication, and support are built in.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-[1px] shadow-lg">
                      <div className="flex items-start gap-4 rounded-2xl bg-white px-5 py-4 transition-colors dark:bg-slate-900">
                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Shield size={18} />
                        </div>
                        <div>
                          <p className="font-semibold text-text-primary dark:text-slate-100">Built with responsible intent</p>
                          <p className="mt-1 text-sm text-text-secondary dark:text-slate-400">
                            Secure Her aims to support safer decisions, quicker action, and a greater sense of control.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-surface py-20 md:py-28 transition-colors dark:bg-slate-900/40">        <div className="container-base px-6 md:px-8">          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="animate-slide-up">
              <p className="text-caption mb-4 text-primary">Our Story</p>
              <h2>Why Secure Her Exists</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-secondary max-w-2xl">
                <p>
                  Women should not have to compromise their freedom, mobility, or peace of mind
                  because of safety concerns.
                </p>
                <p>
                  Secure Her was created from the belief that technology can be a practical part of
                  prevention, rapid response, awareness, and community support. Not as a dramatic
                  promise, but as a useful layer of protection in everyday life.
                </p>
                <p>
                  Our goal is to build tools that feel calm, clear, and dependable — helping women
                  navigate daily routines, unfamiliar moments, and potentially unsafe situations with
                  greater confidence.
                </p>
              </div>
            </div>

            <Card className="border-border bg-white/90 p-6 md:p-8 shadow-soft animate-fade-in dark:border-slate-800 dark:bg-slate-900/90">
              <div className="grid gap-4">
                <div className="rounded-2xl border border-border bg-surface-secondary p-5 dark:border-slate-800 dark:bg-slate-800/80">
                  <p className="text-caption mb-2">The problem we are trying to solve</p>
                  <p className="text-base text-text-secondary dark:text-slate-400">
                    Too many women are forced to think about safety before freedom — changing routes,
                    adjusting routines, or carrying unnecessary fear into ordinary moments.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-caption mb-2">Why technology matters</p>
                  <p className="text-base text-text-secondary dark:text-slate-400">
                    When designed responsibly, it can make support more immediate, decisions more
                    informed, and users more prepared without overwhelming them.
                  </p>
                </div>
                <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-[1px]">
                  <div className="rounded-2xl bg-white px-5 py-5 transition-colors dark:bg-slate-900">
                    <p className="text-caption mb-2">What Secure Her stands for</p>
                    <p className="text-base text-text-secondary dark:text-slate-400">
                      Protection that respects dignity, independence, and the realities of everyday life.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section id="our-mission" className="bg-background py-20 md:py-28 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
            <Card className="p-8 md:p-10 bg-white border-border shadow-soft animate-slide-up dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Shield size={24} />
              </div>
              <p className="text-caption mt-6 mb-3 text-primary">Our Mission</p>
              <h2 className="text-2xl md:text-3xl">
                To empower women with accessible technology, reliable safety tools, and a supportive
                community that helps them navigate the world with greater confidence.
              </h2>
            </Card>

            <Card className="relative overflow-hidden p-8 md:p-10 border-0 bg-gradient-to-br from-primary via-primary-dark to-secondary text-white shadow-xl animate-fade-in">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-white/10 blur-3xl" />
              </div>
              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                  <Sparkles size={24} />
                </div>
                <p className="mt-6 mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white/75">Our Vision</p>
                <h2 className="text-2xl md:text-3xl text-white">
                  A world where every woman can move freely, live confidently, and feel safer wherever she goes.
                </h2>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 transition-colors dark:bg-slate-950 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14 animate-slide-up">
            <p className="text-caption mb-3 text-primary">What We Believe</p>
            <h2 className="text-slate-900 dark:text-slate-100">Principles that shape every decision</h2>
            <p className="mt-4 text-lg text-text-secondary dark:text-slate-400">
              Secure Her is grounded in values that keep the product practical, respectful, and truly supportive.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {beliefs.map(({ icon: Icon, title, description, accent }) => (
              <Card
                key={title}
                hoverable
                className="group h-full border-border bg-white p-6 md:p-7 animate-fade-in dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${accentClasses[accent]}`}>
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-text-primary dark:text-slate-100">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary dark:text-slate-300">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-background py-20 transition-colors dark:bg-slate-950 md:py-32">
        <div className="absolute inset-x-0 top-10 mx-auto h-72 max-w-4xl rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="container-base px-6 md:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
            <p className="text-caption mb-3 text-primary">What Makes Secure Her Different</p>
            <h2 className="text-slate-900 dark:text-slate-100">More than another safety application</h2>
            <p className="mt-4 text-lg text-text-secondary dark:text-slate-400">
              Secure Her brings together multiple layers of support into one thoughtful, user-centered experience.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-xl backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/80 md:p-10">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div className="grid gap-6">
                  {differentiators.slice(0, 3).map(({ icon: Icon, title, description }) => (
                    <Card key={title} className="p-5 border-border bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-text-primary dark:text-slate-100">{title}</h3>
                          <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">{description}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="flex items-center justify-center py-4 lg:py-0">
                  <div className="relative flex h-40 w-40 md:h-48 md:w-48 items-center justify-center rounded-full border border-primary/20 bg-gradient-to-br from-primary/10 via-white to-secondary/10 shadow-lg dark:via-slate-900">
                    <div className="absolute inset-4 rounded-full border border-dashed border-primary/25" />
                    <div className="absolute inset-10 rounded-full border border-dashed border-secondary/25" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
                      <Shield size={34} />
                    </div>
                  </div>
                </div>

                <div className="grid gap-6">
                  {differentiators.slice(3).map(({ icon: Icon, title, description }) => (
                    <Card key={title} className="p-5 border-border bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-text-primary dark:text-slate-100">{title}</h3>
                          <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">{description}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 md:py-28 transition-colors dark:bg-slate-900/40">
        <div className="container-base px-6 md:px-8">
          <Card className="max-w-5xl mx-auto overflow-hidden border-border bg-white shadow-xl transition-colors dark:border-slate-800 dark:bg-slate-900">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="bg-gradient-to-br from-primary via-primary-dark to-secondary p-8 md:p-10 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">Our Commitment</p>
                <h2 className="mt-4 text-3xl md:text-4xl text-white">Responsible, evolving support for real-world safety</h2>
              </div>
              <div className="p-8 md:p-10 lg:p-12">
                <div className="space-y-5 text-base md:text-lg leading-relaxed text-text-secondary dark:text-slate-400">
                  <p>
                    Secure Her is continuously evolving based on user needs, feedback, and a responsible approach to technology.
                  </p>
                  <p>
                    Our goal is not to replace emergency services or guarantee complete safety. It is to provide useful tools that can support users in moments of uncertainty, help them respond more quickly, and strengthen confidence in everyday life.
                  </p>
                  <p>
                    That commitment means staying practical, trustworthy, and focused on building features that serve real needs with care.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-primary py-24 md:py-32 text-white text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container-base px-6 md:px-8 relative z-10 animate-fade-in">
          <h2 className="max-w-4xl mx-auto text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
            Because Feeling Safe Should Never Be a Privilege.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/85">
            Join us in building a safer, more connected future.
          </p>
          <div className="mt-10">
            <button
              type="button"
              onClick={() => navigate('/safety-hub')}
              className="focus-ring inline-flex rounded-full bg-white px-10 py-3.5 text-sm font-semibold text-primary shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <span aria-hidden="true" className="cta-text-blink">Explore Secure Her</span>
              <span className="sr-only">Explore Secure Her</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
