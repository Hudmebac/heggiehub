import Link from 'next/link';
import { ArrowRight, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  projects: number;
  playArea: number;
  tools: number;
}

export function HeroSection({ projects, playArea, tools }: HeroSectionProps) {
  const stats = [
    { value: projects, label: 'projects' },
    { value: playArea, label: 'play area' },
    { value: tools, label: 'tools' },
  ];

  return (
    <section className="section-padding relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-secondary/15 blur-3xl"
      />
      <div className="container mx-auto relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden />
            HeggieHub · apps, games &amp; stories
          </p>

          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            I make small things on the web,{' '}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              then finish them.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I am Craig Heggie, a Technical Product Manager. By day I turn hard technical problems
            into products people can use. In the evenings I build games, calm toolkits, research
            tools and a camel called Ralph. This is the shelf.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 sm:w-auto">
              <Link href="#projects">
                Browse the projects
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="https://zacarcade.netlify.app/" target="_blank" rel="noopener noreferrer">
                Visit Zany Arcade
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card/60 px-3 py-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-bold tabular-nums sm:text-3xl">{stat.value}</dd>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>

          <p className="mx-auto mt-8 flex max-w-2xl items-start gap-2 border-t border-border/60 pt-6 text-left text-xs italic text-muted-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
            <span>
              I might have &lsquo;Technical&rsquo; in my job title, but that does not make me a
              Software Engineer. I am a Technical Product Manager dabbling in app creation with AI
              tooling, and learning along the way.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
