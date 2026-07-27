'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { education } from '@/lib/data';
import { GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function Education() {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section id="education" className="py-20 md:py-28 bg-muted/20 border-y border-border/40">
      <div ref={ref} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Education"
          title="Academic Foundation"
          subtitle="Formal degree education in Artificial Intelligence, Computer Vision, and Software Engineering."
        />

        <div className="grid grid-cols-1 gap-8">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-card border border-border/80 shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <GraduationCap className="w-40 h-40 text-foreground" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-primary/10 text-primary shrink-0">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-foreground">
                      {item.institution}
                    </h3>
                    <p className="text-base font-semibold text-primary mt-0.5">
                      {item.degree} in {item.field}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent" className="gap-1 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Currently Enrolled
                  </Badge>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.startDate} - Present</span>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground text-base leading-relaxed max-w-3xl">
                {item.description ||
                  'Specializing in Deep Learning, Computer Vision algorithms, LLM architectures, and data structures while building production-grade AI applications.'}
              </p>

              <div className="mt-6 pt-6 border-t border-border/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Computer Vision & Deep Learning</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Neural Networks & Pipeline Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Arabic NLP & Model Deployment</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
