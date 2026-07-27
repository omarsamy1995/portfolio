'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { personalData } from '@/lib/data';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Contact() {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/20 border-t border-border/40">
      <div ref={ref} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Get In Touch"
          title="Let's Build Intelligent Systems Together"
          subtitle="Open for Machine Learning Engineering, Computer Vision, and LLM Deployment opportunities."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-card border border-border/80 shadow-xs flex flex-col justify-between space-y-6"
          >
            <div>
              <h3 className="text-2xl font-extrabold text-foreground mb-2">
                Contact Information
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Feel free to reach out directly via email, phone, or LinkedIn. I am always interested in discussing technical challenges, project collaborations, and career opportunities.
              </p>
            </div>

            <div className="space-y-4">
              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-muted/50 border border-border/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-muted-foreground font-semibold block">Email</span>
                    <a
                      href={`mailto:${personalData.socials.email}`}
                      className="text-sm sm:text-base font-bold text-foreground hover:text-primary transition-colors truncate block"
                    >
                      {personalData.socials.email}
                    </a>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(personalData.socials.email, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </Button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-muted/50 border border-border/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground font-semibold block">Phone</span>
                    <a
                      href={`tel:${personalData.socials.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-bold text-foreground hover:text-primary transition-colors block"
                    >
                      {personalData.socials.phone}
                    </a>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(personalData.socials.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="shrink-0"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </Button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-muted/50 border border-border/60 flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground font-semibold block">Location</span>
                  <span className="text-sm sm:text-base font-bold text-foreground block">
                    {personalData.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Profiles & Quick Message Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-3xl bg-card border border-border/80 shadow-xs flex flex-col justify-between space-y-6"
          >
            <div>
              <h3 className="text-2xl font-extrabold text-foreground mb-2">
                Connect Online
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Connect directly through my professional social profiles or download my latest resume.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <div className="p-4 rounded-2xl bg-muted/60 border border-border/60 hover:border-primary/40 hover:bg-muted transition-all duration-200 flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-foreground text-sm block group-hover:text-primary">
                      LinkedIn
                    </span>
                    <span className="text-xs text-muted-foreground">Professional Profile</span>
                  </div>
                </div>
              </a>

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <div className="p-4 rounded-2xl bg-muted/60 border border-border/60 hover:border-primary/40 hover:bg-muted transition-all duration-200 flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 rounded-xl bg-slate-800/10 text-slate-800 dark:text-slate-200 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-foreground text-sm block group-hover:text-primary">
                      GitHub
                    </span>
                    <span className="text-xs text-muted-foreground">Repositories & Code</span>
                  </div>
                </div>
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-cyan-500/10 border border-primary/20 space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>Direct Mail</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Click below to launch your default mail client prepopulated with Omar&apos;s email address.
              </p>
              <a
                href={`mailto:${personalData.socials.email}?subject=Hiring%20/%20Project%20Inquiry%20-%20Omar%20Marzouk`}
                className="block"
              >
                <Button className="w-full rounded-xl gap-2 shadow-md">
                  <Send className="w-4 h-4" />
                  <span>Send Email Message</span>
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
