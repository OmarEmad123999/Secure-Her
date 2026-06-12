import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'secure-her-scenarios-progress';

const categories = [
  'Online Privacy',
  'Social Media Safety',
  'Cyberbullying',
  'Online Scams',
  'Personal Information Protection',
  'Confidence Building',
];

const scenarios = [
  {
    id: 'scenario-a',
    title: 'Unknown Social Media Message',
    description:
      'A new account sends you a private message asking if you want to join a group chat and share your personal profile information.',
    choices: [
      {
        label: 'Ignore the request and block the account.',
        feedback:
          'Great decision. Keeping distance from unknown accounts helps protect your privacy and reduces risk.',
        safe: true,
      },
      {
        label: 'Reply and share your profile so they can add you.',
        feedback:
          'Sharing your profile with strangers can expose personal details and make it easier for someone to trick you later.',
        safe: false,
      },
      {
        label: 'Ask a friend if the account seems trustworthy before responding.',
        feedback:
          'It’s wise to check with someone you trust, but avoid sharing personal details until you confirm the account is real.',
        safe: false,
      },
    ],
  },
  {
    id: 'scenario-b',
    title: 'Cyberbullying Situation',
    description:
      'Someone in a group chat is posting mean comments about a classmate and asking you to join. You want to stay supportive without making things worse.',
    choices: [
      {
        label: 'Speak privately with the person being targeted and offer support.',
        feedback:
          'That shows maturity. Supporting the person privately helps them feel heard without contributing to the bullying.',
        safe: true,
      },
      {
        label: 'Join the chat and post a joke to fit in with the group.',
        feedback:
          'Joining the bullying can make the situation worse and may hurt others, even if you feel pressure to fit in.',
        safe: false,
      },
      {
        label: 'Leave the group chat and report the behavior if it continues.',
        feedback:
          'That is a strong choice. Removing yourself from negative spaces and reporting harmful behavior is healthy.',
        safe: true,
      },
    ],
  },
  {
    id: 'scenario-c',
    title: 'Sharing Personal Information Online',
    description:
      'A friend asks for your home address to send a surprise gift, but the conversation is happening in a public comment thread.',
    choices: [
      {
        label: 'Tell them you’ll share the address privately, not in the thread.',
        feedback:
          'Perfect. Keeping personal information out of public spaces helps protect your privacy.',
        safe: true,
      },
      {
        label: 'Post the address in the thread so they can easily see it.',
        feedback:
          'Sharing your address publicly can make it visible to people you don’t know and put your safety at risk.',
        safe: false,
      },
      {
        label: 'Ignore the request because it seems too personal.',
        feedback:
          'That is a reasonable boundary, especially if you are unsure about how the information will be used.',
        safe: true,
      },
    ],
  },
];

const badgeDefinitions = [
  {
    key: 'Safety Explorer',
    description: 'Complete at least one scenario to earn your first badge.',
    threshold: 1,
  },
  {
    key: 'Privacy Champion',
    description: 'Finish two scenarios with thoughtful choices.',
    threshold: 2,
  },
  {
    key: 'Digital Confidence Builder',
    description: 'Complete every scenario and keep learning with confidence.',
    threshold: 3,
  },
];

export function InteractiveScenariosPage() {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [lastCompleted, setLastCompleted] = useState('None yet');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCompletedScenarios(parsed.completed || []);
        setLastCompleted(parsed.lastCompleted || 'None yet');
      } catch (error) {
        console.error('Unable to load scenario progress', error);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ completed: completedScenarios, lastCompleted })
    );
  }, [completedScenarios, lastCompleted]);

  const currentScenario = scenarios[currentScenarioIndex];
  const progressCount = completedScenarios.length;
  const progressPercentage = Math.round((progressCount / scenarios.length) * 100);

  const earnedBadges = useMemo(
    () => badgeDefinitions.map((badge) => ({
      ...badge,
      earned: progressCount >= badge.threshold,
    })),
    [progressCount]
  );

  const handleChoice = (choice) => {
    setSelectedChoice(choice.label);
    setFeedback(choice.feedback);
  };

  const handleContinue = () => {
    if (!selectedChoice) {
      return;
    }

    const scenarioId = currentScenario.id;
    if (!completedScenarios.includes(scenarioId)) {
      setCompletedScenarios((prev) => [...prev, scenarioId]);
      setLastCompleted(currentScenario.title);
    }

    const nextIndex = currentScenarioIndex + 1;
    if (nextIndex < scenarios.length) {
      setCurrentScenarioIndex(nextIndex);
      setSelectedChoice(null);
      setFeedback('');
    } else {
      setCurrentScenarioIndex(currentScenarioIndex);
    }
  };

  return (
    <div className="space-y-20">
      <section className="bg-background py-20 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="space-y-8">
              <div className="inline-flex rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary ring-1 ring-secondary/20">
                Practice real decisions in a gentle learning flow
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary leading-tight">
                Interactive Scenarios
              </h1>
              <p className="max-w-2xl text-lg md:text-xl text-text-secondary leading-relaxed">
                Practice real-life digital situations in a safe environment.
              </p>
            </div>
            <div className="rounded-[2rem] border border-border bg-white p-8 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-secondary">Progress Tracker</p>
                  <p className="mt-3 text-3xl font-semibold text-text-primary">{progressPercentage}% Complete</p>
                </div>
                <div className="rounded-3xl bg-surface p-5">
                  <p className="text-sm text-text-secondary">Completed scenarios</p>
                  <p className="mt-2 text-xl font-semibold text-text-primary">{progressCount} of {scenarios.length}</p>
                </div>
                <div className="rounded-3xl bg-surface p-5">
                  <p className="text-sm text-text-secondary">Last completed</p>
                  <p className="mt-2 text-lg font-semibold text-text-primary">{lastCompleted}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-background to-background py-20 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Scenario Categories</p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary">Build skills across key digital safety topics</h2>
            <p className="mt-4 text-lg text-text-secondary leading-relaxed">Explore categories that help you feel safer online in real conversations, posts, and messages.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category} className="rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Category</p>
                <h3 className="mt-4 text-xl font-semibold text-text-primary">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.7fr] items-start">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-border bg-white p-8 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-secondary">Scenario Engine</p>
                  <h2 className="text-3xl font-semibold text-text-primary">{currentScenario.title}</h2>
                  <p className="text-text-secondary leading-relaxed">{currentScenario.description}</p>
                </div>
                <div className="mt-8 space-y-4">
                  {currentScenario.choices.map((choice) => (
                    <button
                      key={choice.label}
                      type="button"
                      onClick={() => handleChoice(choice)}
                      className={`w-full rounded-[1.75rem] border p-5 text-left transition-all duration-200 ${
                        selectedChoice === choice.label
                          ? 'border-primary bg-primary/10 text-text-primary'
                          : 'border-border bg-surface text-text-secondary hover:border-primary/70 hover:bg-primary/5'
                      }`}
                    >
                      <span className="text-base font-semibold">{choice.label}</span>
                    </button>
                  ))}
                </div>
                {feedback && (
                  <div className="mt-8 rounded-[1.75rem] bg-secondary/10 p-6 text-text-primary shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">Immediate Feedback</p>
                    <p className="mt-3 text-base leading-relaxed">{feedback}</p>
                  </div>
                )}
                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={handleContinue}
                    disabled={!selectedChoice}
                    className="inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
            <aside className="space-y-6">
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Learning flow</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-surface p-4">
                    <p className="text-sm font-semibold text-text-primary">Step 1</p>
                    <p className="mt-2 text-text-secondary">Read the situation and consider the safest response.</p>
                  </div>
                  <div className="rounded-3xl bg-surface p-4">
                    <p className="text-sm font-semibold text-text-primary">Step 2</p>
                    <p className="mt-2 text-text-secondary">Choose the option that protects your privacy and confidence.</p>
                  </div>
                  <div className="rounded-3xl bg-surface p-4">
                    <p className="text-sm font-semibold text-text-primary">Step 3</p>
                    <p className="mt-2 text-text-secondary">Read feedback and continue to the next scenario.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Badges</p>
                <div className="mt-6 space-y-4">
                  {earnedBadges.map((badge) => (
                    <div
                      key={badge.key}
                      className={`rounded-3xl p-4 transition-all duration-200 ${
                        badge.earned ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20' : 'bg-surface border border-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-base font-semibold text-text-primary">{badge.key}</p>
                          <p className="mt-2 text-sm text-text-secondary">{badge.description}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge.earned ? 'bg-primary text-white' : 'bg-text-secondary/10 text-text-secondary'}`}>
                          {badge.earned ? 'Earned' : 'Locked'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default InteractiveScenariosPage;
