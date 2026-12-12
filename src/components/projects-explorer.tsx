'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProjectCard } from '@/components/project-card';
import { allTheProjects, playAreaProjectTitles } from '@/data/projects';
import type { Project } from '@/types/project';

type FilterKey = 'feature' | 'play' | 'tool';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'feature', label: 'Projects' },
  { key: 'play', label: 'Play area' },
  { key: 'tool', label: 'Tools' },
];

const playAreaNames = new Set(playAreaProjectTitles.map((title) => title.toLowerCase()));

function groupOf(project: Project): FilterKey {
  if (project.type === 'tool') return 'tool';
  if (playAreaNames.has(project.title.toLowerCase())) return 'play';
  return 'feature';
}

function labelFor(project: Project): string {
  const group = groupOf(project);
  if (group === 'tool') return 'Tool';
  if (group === 'play') return 'Play area';
  return 'Project';
}

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<FilterKey>('feature');
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();

  const counts = useMemo(
    () => ({
      feature: allTheProjects.filter((p) => groupOf(p) === 'feature').length,
      play: allTheProjects.filter((p) => groupOf(p) === 'play').length,
      tool: allTheProjects.filter((p) => groupOf(p) === 'tool').length,
    }),
    []
  );

  const visible = useMemo(() => {
    return allTheProjects
      .filter((project) => groupOf(project) === filter)
      .filter((project) => {
        if (!search) return true;
        const haystack = [
          project.title,
          project.description,
          project.tagline,
          project.moreInfo,
          ...project.tags,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(search);
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [filter, search]);

  return (
    <section id="projects" className="section-padding scroll-mt-16">
      <div className="container mx-auto">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">Shelf</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything in one place</h2>
          <p className="mt-3 text-muted-foreground">
            Search by name or idea, or filter by kind. Projects, the play area and the tools I build
            with, all free and all in the browser.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, e.g. solar, racing, art, calm"
              aria-label="Search projects"
              className="h-11 pl-9 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map(({ key, label }) => {
              const active = filter === key;
              return (
                <Button
                  key={key}
                  type="button"
                  size="sm"
                  variant={active ? 'default' : 'outline'}
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className="rounded-full"
                >
                  {label}
                  <span className="ml-1 text-xs tabular-nums opacity-70">{counts[key]}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.title} project={project} label={labelFor(project)} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border p-10 text-center">
            <p className="text-lg font-semibold">Nothing here yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              No project matches &ldquo;{query}&rdquo; with that filter.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setQuery('');
                setFilter('feature');
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
