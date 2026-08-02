import Link from 'next/link';
import dynamic from 'next/dynamic';
import { BookOpen, Code2, Server, Container, ArrowRight, Github } from 'lucide-react';

const ParticleHero = dynamic(() => import('@/components/ParticleHero'), {
  ssr: false,
});

const topics = [
  {
    title: 'JavaScript',
    description: 'Core language concepts, closures, prototypes, async patterns and more.',
    href: '/docs/javascript',
    icon: Code2,
  },
  {
    title: 'Node.js',
    description: 'Event loop, modules, streams, middleware, authentication and backend essentials.',
    href: '/docs/nodejs',
    icon: Server,
  },
  {
    title: 'React',
    description: 'Components, hooks, state management, performance and modern React patterns.',
    href: '/docs/react',
    icon: BookOpen,
  },
  {
    title: 'Docker',
    description: 'Containers, images, Dockerfile, networking and practical DevOps concepts.',
    href: '/docs/docker',
    icon: Container,
  },
];

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Three.js particle background */}
      <ParticleHero />

      {/* Subtle gradient overlay for readability */}
      <div className="pointer-events-none fixed inset-0 -z-[5] bg-gradient-to-b from-black/40 via-transparent to-black/80" />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-white">
            <Code2 className="h-5 w-5 text-cyan-400" />
            <span>Code Interview Prep</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/docs"
              className="text-white/60 transition-colors hover:text-white"
            >
              Docs
            </Link>
            <a
              href="https://github.com/aniketicloud/CodeInterviewPrep"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300/90 backdrop-blur-sm">
          Practical · Concise · Interview-ready
        </div>

        <h1 className="mb-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Prepare for coding
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
            interviews with clarity
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-base text-white/60 sm:text-lg">
          Short, spoken-style answers with expandable deep dives. Covering JavaScript,
          Node.js, React and Docker — the topics that actually come up in interviews.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-medium text-black shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400"
          >
            Start Preparing
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/docs/javascript"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-sm transition hover:bg-white/10"
          >
            Browse JavaScript
          </Link>
        </div>
      </section>

      {/* Topics */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Topics Covered
          </h2>
          <p className="text-white/50">Focused content for the most common interview areas.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <Link
              key={topic.title}
              href={topic.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:border-cyan-500/40 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <topic.icon className="mb-4 h-8 w-8 text-cyan-400" />
              <h3 className="mb-2 font-semibold text-white transition-colors group-hover:text-cyan-300">
                {topic.title}
              </h3>
              <p className="text-sm text-white/50">{topic.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-y border-white/5 bg-black/40 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How it works
            </h2>
            <p className="text-white/50">Designed for fast revision and deep understanding.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Short Answer',
                desc: 'Speakable, concise answers you can actually use in interviews.',
              },
              {
                step: '2',
                title: 'Quick Example',
                desc: 'Small code snippets that demonstrate the concept clearly.',
              },
              {
                step: '3',
                title: 'Expand for More',
                desc: 'Click "More" for deeper explanation, edge cases and extra examples.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                  {item.step}
                </div>
                <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-white/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Ready to prepare?
        </h2>
        <p className="mb-8 text-white/50">Start with the fundamentals and work your way up.</p>
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-medium text-black shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400"
        >
          Open Documentation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mt-auto border-t border-white/5 bg-black/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Code2 className="h-4 w-4 text-cyan-500/70" />
            <span>Code Interview Prep</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/docs" className="transition-colors hover:text-white">
              Docs
            </Link>
            <a
              href="https://github.com/aniketicloud/CodeInterviewPrep"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
