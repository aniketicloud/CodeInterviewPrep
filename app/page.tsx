import Link from 'next/link';
import {
  BookOpen,
  Code2,
  Server,
  Container,
  ArrowRight,
  Github,
  TerminalSquare,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const topics = [
  {
    title: 'JavaScript',
    description: 'Spoken answers, edge cases, and coding drills for the stuff interviewers actually ask.',
    href: '/docs/javascript/quiz',
    icon: Code2,
  },
  {
    title: 'Node.js',
    description: 'Event loop, modules, streams, auth, and backend patterns you can explain clearly.',
    href: '/docs/nodejs',
    icon: Server,
  },
  {
    title: 'React',
    description: 'Hooks, rendering, state, and component patterns — short and interview-ready.',
    href: '/docs/react/quiz',
    icon: BookOpen,
  },
  {
    title: 'Docker',
    description: 'Containers, images, networking, and deployment concepts without the fluff.',
    href: '/docs/docker',
    icon: Container,
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030712] text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(34,197,94,0.14),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#020617_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:42px_42px]" />

      <header className="sticky top-0 z-50 border-b border-emerald-500/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-emerald-300">
            <TerminalSquare className="h-5 w-5" />
            <span>root@codeprep:~</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <Link href="/docs" className="transition-colors hover:text-white">
              Docs
            </Link>
            <a
              href="https://github.com/aniketicloud/CodeInterviewPrep"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Practical · Fast · Interview-ready
            </div>

            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build your
              <span className="block bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                interview runtime
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              A compact study space for developers who want crisp answers, strong fundamentals,
              and the confidence to explain them out loud.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/docs"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Open the playbook
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/docs/javascript/quiz"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Jump to JavaScript quiz
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-400">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1">React</span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1">Node.js</span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1">Docker</span>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-slate-950/80 p-4 shadow-2xl shadow-emerald-500/10">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-sm text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-slate-300">interview-cli.js</span>
            </div>
            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-slate-200">
{[
  'function prepare(topic) {',
  "  const concepts = ['core idea', 'tradeoffs', 'edge cases'];",
  "  return concepts.map((item) => `${topic}: ${item}`);",
  '',
  "console.log(prepare('JavaScript'));",
  "// ['JavaScript: core idea', 'JavaScript: tradeoffs', 'JavaScript: edge cases']",
].join('\n')}
            </pre>
            <div className="mt-4 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
              <div className="mb-1 flex items-center gap-2 font-semibold">
                <Cpu className="h-4 w-4" />
                Ready to ship answers
              </div>
              <p className="text-emerald-100/80">Short, spoken explanations with enough depth to sound sharp in a real interview.</p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Topic map</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Pick your next checkpoint</h2>
            </div>
            <div className="hidden text-sm text-slate-400 md:block">Fast review · clear examples · no fluff</div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {topics.map((topic) => (
              <Link
                key={topic.title}
                href={topic.href}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-white/10"
              >
                <topic.icon className="mb-4 h-7 w-7 text-emerald-300" />
                <h3 className="mb-2 font-semibold text-white">{topic.title}</h3>
                <p className="text-sm leading-7 text-slate-400">{topic.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-xl shadow-slate-950/40">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Why it works</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Built for the way developers actually study</h2>
              <p className="mt-4 text-slate-400">
                You get a short answer first, a quick example second, and a deeper explanation when you need it.
                That makes it easier to practice out loud and remember the important trade-offs.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Speakable answers', desc: 'Concise phrasing that works in a live interview.', icon: TerminalSquare },
                { title: 'Practical depth', desc: 'Edge cases and modern patterns without overloading you.', icon: ShieldCheck },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <item.icon className="mb-3 h-5 w-5 text-emerald-300" />
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:flex-row lg:px-8">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-emerald-300" />
            <span>Code Interview Prep</span>
          </div>
          <div className="flex items-center gap-6">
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
