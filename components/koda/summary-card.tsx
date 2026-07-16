'use client';

import { motion } from 'framer-motion';
import { FileText, Sparkles, Quote, Calendar, Clock, User } from 'lucide-react';

const easeOut = [0.22, 1, 0.36, 1] as const;

const tags = ['Comfort-focused', 'Home care', 'Family-centered', 'Advance directives'];

const metadata = [
  { icon: User, label: 'Margaret Chen' },
  { icon: Calendar, label: 'Today' },
  { icon: Clock, label: '10:42 AM' },
];

export function SummaryCard({ summary }: { summary: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="relative overflow-hidden rounded-xl border border-border/30 bg-card shadow-card"
    >
      {/* Ambient glow */}
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/[0.04] blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-accent/[0.025] blur-3xl" />

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-border/30 px-8 py-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-tight text-foreground">
              AI Generated Summary
            </h3>
            <p className="text-[12px] text-muted-foreground">
              Care planning recommendation
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-primary/[0.05] px-3 py-1 text-[11px] font-semibold text-primary ring-1 ring-primary/8">
          <Sparkles className="h-3 w-3" />
          AI Draft
        </span>
      </div>

      {/* Metadata row */}
      <div className="relative flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-border/30 px-8 py-4">
        {metadata.map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="flex items-center gap-2 text-[12px] text-muted-foreground">
              <Icon className="h-3.5 w-3.5 text-muted-foreground/40" />
              {m.label}
            </div>
          );
        })}
      </div>

      {/* Body */}
      <div className="relative px-8 py-8">
        <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/25">
          <span className="h-px flex-1 bg-border/30" />
          Care Summary
          <span className="h-px flex-1 bg-border/30" />
        </div>

        <div className="relative">
          <Quote className="absolute -left-3 -top-3 h-7 w-7 text-primary/[0.08]" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display text-[17px] leading-[1.75] text-foreground pl-8"
          >
            {summary}
          </motion.p>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.3, ease: easeOut }}
              className="rounded-full border border-border/30 bg-muted/15 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-all duration-200 hover:border-primary/12 hover:bg-primary/[0.03] hover:text-foreground"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
