'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { experiences } from '@/lib/data';
import { Calendar, Building2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function Experience() {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-20 md:py-28 relative overflow-hidden">
      <div ref={ref} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Experience"
          title="Practical Training & Industry Experience"
          subtitle="Intensive hands-on programs covering data science, deep learning, and enterprise ML engineering workflows."
        />

        <div className="relative border-l-2 border-primary/30 dark:border-primary/20 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center shadow-md group-hover:scale-125 transition-transform duration-300">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/80 shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                  {exp.description}
                </p>

                {exp.skills && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                    {exp.skills.map((skill, sIdx) => (
                      <Badge key={sIdx} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
