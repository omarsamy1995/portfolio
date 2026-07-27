'use client';

import React, { useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { skillsList, skillCategories } from '@/lib/data';
import { SkillCard } from './SkillCard';

export function Skills() {
  const [ref] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredSkills =
    activeCategory === 'All'
      ? skillsList
      : skillCategories.find((c) => c.category === activeCategory)?.skills || skillsList;

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Skills"
          title="Tools & Technologies"
          subtitle="A comprehensive toolkit for developing end-to-end computer vision, deep learning, and deployment solutions."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-md scale-105'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <SkillCard key={skill} skill={skill} index={index} />
          ))}
        </div>

        {/* Categorized Tech Stack Detailed Highlight */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-card/60 border border-border/70 backdrop-blur-sm space-y-3"
            >
              <h4 className="font-bold text-base text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {cat.category}
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-muted/80 text-xs font-medium text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
