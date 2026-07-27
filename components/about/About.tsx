'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { personalData } from '@/lib/data';
import {
  Brain,
  Eye,
  Languages,
  Rocket,
  GraduationCap,
  Award,
  Layers,
} from 'lucide-react';

export function About() {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  const focusAreas = [
    {
      icon: Eye,
      title: 'Computer Vision',
      description:
        'YOLOv8 spatial object detection, real-time tracking, custom annotation pipelines, and high-precision license plate recognition.',
    },
    {
      icon: Brain,
      title: 'Large Language Models',
      description:
        'LLaMA 3 fine-tuning, prompt engineering, RAG system construction, and local model deployment for enterprise production.',
    },
    {
      icon: Languages,
      title: 'Arabic OCR & NLP',
      description:
        'Solving complex Arabic character ambiguity, diacritics normalization, and text extraction where standard off-the-shelf tools fail.',
    },
    {
      icon: Rocket,
      title: 'End-to-End ML Systems',
      description:
        'Building complete applications from raw data collection to FastAPI backends, Streamlit demos, and Dockerized deployments.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30 border-y border-border/40">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="Engineered for Real-World AI Impact"
          subtitle="Combining computer vision, LLM deployment, and specialized Arabic NLP into functional production systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-foreground/90 leading-relaxed text-base sm:text-lg"
          >
            <p className="bg-card/70 p-6 rounded-2xl border border-border/60 shadow-xs backdrop-blur-sm">
              {personalData.about}
            </p>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-card border border-border/80 text-center shadow-2xs">
                <GraduationCap className="w-6 h-6 text-primary mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">B.Sc. AI</span>
                <span className="text-xs text-muted-foreground font-medium">Pharos University</span>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/80 text-center shadow-2xs">
                <Award className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">9 Months</span>
                <span className="text-xs text-muted-foreground font-medium">AMIT ML Diploma</span>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/80 text-center shadow-2xs">
                <Layers className="w-6 h-6 text-cyan-500 mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">End-to-End</span>
                <span className="text-xs text-muted-foreground font-medium">Deployed ML Systems</span>
              </div>
            </div>
          </motion.div>

          {/* Focus Areas Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            <h3 className="text-lg font-bold text-foreground mb-1">Core Focus Areas</h3>
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-card border border-border/70 shadow-2xs hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
                        {area.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-normal">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
