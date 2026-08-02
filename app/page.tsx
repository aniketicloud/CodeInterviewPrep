import Link from 'next/link';
import { BookOpen, Code2, Server, Container, ArrowRight, Github } from 'lucide-react';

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
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-fd-border bg-fd-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <Code2 className="h-5 w-5 text-blue-500" />
            <span>Code Interview Prep</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/docs" className="text-fd-muted-foreground hover:text-fd-foreground transition-colors">
              Docs
            </Link>
            <a
              href="https://github.com/aniketicloud/CodeInterviewPrep"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fd-muted-foreground hover:text-fd-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-fd-border bg-fd-muted/50 px-3 py-1 text-xs text-fd-muted-foreground">
            Practical · Concise · Interview-ready
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Prepare for coding
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              interviews with clarity
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-fd-muted-foreground">
            Short, spoken-style answers with expandable deep dives. Covering JavaScript, Node.js, React and Docker — the topics that actually come up in interviews.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
            >
              Start Preparing
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/javascript"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border px-6 py-3 text-sm font-medium transition hover:bg-fd-muted"
            >
              Browse JavaScript
            </Link>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">Topics Covered</h2>
          <p className="text-fd-muted-foreground">Focused content for the most common interview areas.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <Link
              key={topic.title}
              href={topic.href}
              className="group rounded-xl border border-fd-border bg-fd-card p-6 transition hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5"
            >
              <topic.icon className="mb-4 h-8 w-8 text-blue-500" />
              <h3 className="mb-2 font-semibold group-hover:text-blue-400 transition-colors">{topic.title}</h3>
              <p className="text-sm text-fd-muted-foreground">{topic.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-fd-border bg-fd-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">How it works</h2>
            <p className="text-fd-muted-foreground">Designed for fast revision and deep understanding.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500 font-bold">1</div>
              <h3 className="mb-2 font-semibold">Short Answer</h3>
              <p className="text-sm text-fd-muted-foreground">Speakable, concise answers you can actually use in interviews.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500 font-bold">2</div>
              <h3 className="mb-2 font-semibold">Quick Example</h3>
              <p className="text-sm text-fd-muted-foreground">Small code snippets that demonstrate the concept clearly.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500 font-bold">3</div>
              <h3 className="mb-2 font-semibold">Expand for More</h3>
              <p className="text-sm text-fd-muted-foreground">Click "More" for deeper explanation, edge cases and extra examples.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">Ready to prepare?</h2>
        <p className="mb-8 text-fd-muted-foreground">Start with the fundamentals and work your way up.</p>
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          Open Documentation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-fd-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-fd-muted-foreground">
            <Code2 className="h-4 w-4" />
            <span>Code Interview Prep</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-fd-muted-foreground">
            <Link href="/docs" className="hover:text-fd-foreground transition-colors">Docs</Link>
            <a
              href="https://github.com/aniketicloud/CodeInterviewPrep"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fd-foreground transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
