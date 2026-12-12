import Link from 'next/link';
import { Github, Linkedin, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FOOTER_GROUPS = [
  {
    title: 'On this site',
    links: [
      { label: 'Projects', href: '#projects', external: false },
      { label: 'Gallery', href: '#gallery', external: false },
      { label: 'Jukebox', href: '#jukebox', external: false },
      { label: 'About', href: '#bio', external: false },
    ],
  },
  {
    title: 'Latest work',
    links: [
      { label: 'Zany Arcade Company', href: 'https://zacarcade.netlify.app/', external: true },
      { label: 'Down, Down, Down', href: 'https://downdowndown.netlify.app/', external: true },
      { label: 'ZoomZac', href: 'https://zoomzac.netlify.app/', external: true },
      { label: 'Emberglow', href: 'https://emberglow.netlify.app/', external: true },
    ],
  },
  {
    title: 'Energy and evidence',
    links: [
      { label: 'Helios UK', href: 'https://heliosuk.netlify.app/', external: true },
      { label: 'Helios Control', href: 'https://helioheggie.netlify.app/', external: true },
      { label: 'Helios Elements', href: 'https://helioselements.netlify.app/', external: true },
      { label: 'The Teardown Room', href: 'https://heliosrea.netlify.app/', external: true },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-muted/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em]">HeggieHub</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Games, calm toolkits, research tools and stories by Craig Heggie. Everything is free,
              runs in the browser and needs no account.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
                {group.title}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-muted-foreground transition hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {currentYear} Craig Heggie. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.linkedin.com/in/craig-heggie-a51b4340/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn profile"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com/Hudmebac"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub profile"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="/admin" title="Admin login">
                <Lock className="h-5 w-5" />
                <span className="sr-only">Admin</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
