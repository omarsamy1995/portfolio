'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  ArrowDown,
  Sparkles,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { personalData } from '@/lib/data';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center justify-center overflow-hidden"
    >
      {/* Background Decorative Blur Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] sm:h-[450px] rounded-full bg-primary/10 blur-[120px] dark:bg-primary/20" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="absolute top-20 -left-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-muted/80 border border-border/80 text-xs font-semibold text-foreground mb-8 backdrop-blur-sm shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Available for AI & ML Engineering Roles</span>
        </motion.div>

        {/* Profile Image Avatar Container with Animated Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-8 group"
        >
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary via-cyan-500 to-emerald-500 blur-md opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse-subtle" />
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-background shadow-2xl bg-card">
            <Image
              src={personalData.avatarUrl}
              alt={personalData.fullName}
              fill
              priority
              sizes="(max-width: 640px) 144px, 176px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-background border border-border p-1.5 rounded-full shadow-md text-emerald-500">
            <CheckCircle2 className="w-5 h-5 fill-emerald-500/20" />
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground max-w-4xl"
        >
          {personalData.fullName}
        </motion.h1>

        {/* Subtitle Role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-3 text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-primary via-blue-600 to-cyan-500 bg-clip-text text-transparent"
        >
          {personalData.role}
        </motion.p>

        {/* Tagline Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl"
        >
          {personalData.summary.split(' · ').map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-md bg-card/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Location & Institution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground font-medium"
        >
          <MapPin className="w-4 h-4 text-primary" />
          <span>{personalData.location}</span>
          <span>•</span>
          <span>Pharos University (B.Sc. AI)</span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a href="#projects" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto rounded-full gap-2 shadow-lg hover:shadow-xl">
              <Sparkles className="w-4 h-4" />
              <span>Explore Projects</span>
            </Button>
          </a>
          <a
            href={personalData.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-full gap-2 border-border shadow-xs"
            >
              <FileText className="w-4 h-4" />
              <span>View CV / Resume</span>
            </Button>
          </a>
        </motion.div>

        {/* Social Link Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 flex items-center gap-3"
        >
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-3 rounded-full border border-border/80 bg-card hover:bg-muted text-foreground hover:text-primary transition-all duration-200 hover:scale-110 shadow-xs"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-3 rounded-full border border-border/80 bg-card hover:bg-muted text-foreground hover:text-primary transition-all duration-200 hover:scale-110 shadow-xs"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalData.socials.email}`}
            aria-label="Email Me"
            className="p-3 rounded-full border border-border/80 bg-card hover:bg-muted text-foreground hover:text-primary transition-all duration-200 hover:scale-110 shadow-xs"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1, duration: 0.5 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          }}
          className="mt-16 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll down to About section"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </div>
    </section>
  );
}
