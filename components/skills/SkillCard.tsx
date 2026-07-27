'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Box,
  Cpu,
  Eye,
  FileCode2,
  Bot,
  Zap,
  Layout,
  Container,
  GitBranch,
  BarChart2,
  Workflow,
  CheckCircle2,
} from 'lucide-react';

interface SkillCardProps {
  skill: string;
  index: number;
}

const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Python: Code,
  YOLOv8: Eye,
  TensorFlow: Cpu,
  OpenCV: Box,
  EasyOCR: FileCode2,
  'LLaMA 3': Bot,
  FastAPI: Zap,
  Streamlit: Layout,
  Docker: Container,
  Git: GitBranch,
  'Data Visualisation': BarChart2,
  'Pipeline Design': Workflow,
  'Model Evaluation': CheckCircle2,
};

export function SkillCard({ skill, index }: SkillCardProps) {
  const IconComponent = skillIcons[skill] || Code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="p-4 rounded-xl bg-card border border-border/70 shadow-2xs hover:shadow-md hover:border-primary/50 transition-all duration-300 flex items-center gap-3.5 group cursor-pointer"
    >
      <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
        <IconComponent className="w-5 h-5" />
      </div>
      <span className="font-semibold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
        {skill}
      </span>
    </motion.div>
  );
}
