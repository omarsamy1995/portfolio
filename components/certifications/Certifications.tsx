'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { certifications } from '@/lib/data';
import { Award, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function Certifications() {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section id="certifications" className="py-20 md:py-28 relative">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Certifications"
          title="Professional Diplomas & Certificates"
          subtitle="Verified credentials in Machine Learning, Deep Learning, AI Agents, and Python Software Engineering."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-card border border-border/80 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  <Badge variant="outline" className="text-xs font-semibold">
                    {cert.year}
                  </Badge>
                </div>

                <div>
                  <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors leading-snug">
                    {cert.name}
                  </h3>
                  {cert.issuer && (
                    <p className="text-xs sm:text-sm font-semibold text-muted-foreground mt-1.5 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{cert.issuer}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground font-medium">
                <span>Verified Credential</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
