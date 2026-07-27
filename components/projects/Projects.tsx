'use client';

import React from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projects, personalData } from '@/lib/data';
import { ProjectCard } from './ProjectCard';
import { Github, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Projects() {
  const [ref] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-20 md:py-28 bg-muted/20 border-y border-border/40">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Featured Projects"
          title="Applied AI & Computer Vision Systems"
          subtitle="Real-world ML applications engineered from scratch — featuring custom dataset curation, OCR post-processing, and web inference deployments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* GitHub Portfolio Link Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-card to-cyan-500/10 border border-primary/20 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h4 className="text-xl font-bold text-foreground">
              Interested in seeing more code & experimental pipelines?
            </h4>
            <p className="text-sm text-muted-foreground">
              Explore my active repositories on GitHub for custom dataset tools, model training logs, and FastAPI integrations.
            </p>
          </div>
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Button size="lg" className="rounded-full gap-2 shadow-md">
              <Github className="w-5 h-5" />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
