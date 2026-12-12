import type { Project } from '@/types/project';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Info, Package } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ProjectCardProps {
  project: Project;
  label?: string;
}

export function ProjectCard({ project, label }: ProjectCardProps) {
  const ProjectIcon = project.icon || Package;
  const openLabel = project.type === 'tool' ? 'Open tool' : 'Open project';
  const shownTags = project.tags.slice(0, 4);
  const extraTags = project.tags.length - shownTags.length;

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/70 bg-card transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-[0_18px_40px_-24px_hsl(var(--secondary)/0.6)]">
      <div aria-hidden className="h-1.5 w-full bg-gradient-to-r from-secondary/80 via-accent/60 to-transparent" />

      <CardHeader className="gap-2 pb-2">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-secondary">
            <ProjectIcon className="h-6 w-6" />
          </span>
          {label && (
            <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
              {label}
            </Badge>
          )}
        </div>
        <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
        {project.tagline && <p className="text-sm font-medium text-secondary">{project.tagline}</p>}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 pb-4 pt-0">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-1.5">
          {shownTags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
          {extraTags > 0 && (
            <li className="rounded-full border border-dashed border-border px-2 py-0.5 text-[11px] text-muted-foreground">
              +{extraTags}
            </li>
          )}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto items-center gap-2 pt-0">
        {project.moreInfo && (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1">
                <Info className="mr-1 h-4 w-4" />
                More info
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[80vh] sm:max-w-[600px]">
              <DialogHeader className="pr-8 text-left">
                <DialogTitle>{project.title}</DialogTitle>
                <DialogDescription>
                  {project.tagline ?? `Detailed information about ${project.title}.`}
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="max-h-[60vh] p-1">
                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {project.moreInfo.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </ScrollArea>
              {project.liveUrl && (
                <Button asChild className="mt-2 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {openLabel}
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              )}
            </DialogContent>
          </Dialog>
        )}

        {project.repoUrl && (
          <Button variant="outline" size="sm" asChild>
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}>
              <Github className="h-4 w-4" />
            </a>
          </Button>
        )}

        {project.liveUrl && (
          <Button
            asChild
            size="sm"
            className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {openLabel}
              <ExternalLink className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
