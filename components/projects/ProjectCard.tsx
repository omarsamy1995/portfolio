'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectItem } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group rounded-3xl bg-card border border-border/80 shadow-xs hover:shadow-xl hover:border-primary/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
    >
      {/* Project Image Box */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-muted">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

        {project.featured && (
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/90 backdrop-blur-md text-primary-foreground text-xs font-semibold shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Project
            </span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies Pills & Action Links */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.map((tech, tIdx) => (
              <Badge key={tIdx} variant="secondary" className="text-xs font-medium">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
            {project.sourceCode && (
              <a
                href={project.sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="sm" className="w-full gap-2 rounded-xl">
                  <Github className="w-4 h-4" />
                  <span>Code Repository</span>
                </Button>
              </a>
            )}

            {project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button size="sm" className="w-full gap-2 rounded-xl">
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </Button>
              </a>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                disabled
                className="text-xs text-muted-foreground cursor-not-allowed"
              >
                Internal/Local Demo
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
