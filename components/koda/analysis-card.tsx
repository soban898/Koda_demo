'use client';

import { motion } from 'framer-motion';
import {
  HeartHandshake,
  Stethoscope,
  Users,
  Gauge,
  ShieldAlert,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AnalysisCard } from '@/lib/mock-data';

const easeOut = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, LucideIcon> = {
  HeartHandshake,
  Stethoscope,
  Users,
  Gauge,
  ShieldAlert,
};

const accentMap: Record<
  AnalysisCard['accent'],
  {
    bg: string;
    text: string;
    ring: string;
    barGradient: string;
    stroke: string;
    glow: string;
    dot: string;
    softBg: string;
  }
> = {
  blue: {
    bg: 'bg-primary/[0.05]',
    text: 'text-primary',
    ring: 'ring-primary/8',
    barGradient: 'from-primary to-primary/60',
    stroke: 'stroke-primary',
    glow: 'group-hover:shadow-[0_8px_28px_-10px_hsl(221_83%_53%_/_0.25)]',
    dot: 'bg-primary',
    softBg: 'bg-primary/[0.03]',
  },
  teal: {
    bg: 'bg-accent/[0.05]',
    text: 'text-accent',
    ring: 'ring-accent/8',
    barGradient: 'from-accent to-accent/60',
    stroke: 'stroke-accent',
    glow: 'group-hover:shadow-[0_8px_28px_-10px_hsl(199_89%_48%_/_0.25)]',
    dot: 'bg-accent',
    softBg: 'bg-accent/[0.03]',
  },
  violet: {
    bg: 'bg-violet-500/[0.05]',
    text: 'text-violet-500',
    ring: 'ring-violet-500/8',
    barGradient: 'from-violet-500 to-violet-500/60',
    stroke: 'stroke-violet-500',
    glow: 'group-hover:shadow-[0_8px_28px_-10px_hsl(280_65%_60%_/_0.25)]',
    dot: 'bg-violet-500',
    softBg: 'bg-violet-500/[0.03]',
  },
  amber: {
    bg: 'bg-warning/[0.05]',
    text: 'text-warning',
    ring: 'ring-warning/8',
    barGradient: 'from-warning to-warning/60',
    stroke: 'stroke-warning',
    glow: 'group-hover:shadow-[0_8px_28px_-10px_hsl(38_92%_50%_/_0.25)]',
    dot: 'bg-warning',
    softBg: 'bg-warning/[0.03]',
  },
  emerald: {
    bg: 'bg-success/[0.05]',
    text: 'text-success',
    ring: 'ring-success/8',
    barGradient: 'from-success to-success/60',
    stroke: 'stroke-success',
    glow: 'group-hover:shadow-[0_8px_28px_-10px_hsl(142_71%_45%_/_0.25)]',
    dot: 'bg-success',
    softBg: 'bg-success/[0.03]',
  },
};

function ConfidenceRing({ value, strokeClass }: { value: number; strokeClass: string }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative h-[80px] w-[80px]">
      <svg className="h-[80px] w-[80px] -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          strokeWidth="3"
          className="stroke-border/40"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: easeOut, delay: 0.3 }}
          className={strokeClass}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-base font-bold tabular-nums text-foreground">
          {value}%
        </span>
        <span className="text-[9px] font-medium uppercase tracking-wide text-muted-foreground/40">
          Score
        </span>
      </div>
    </div>
  );
}

function RiskMeter({ risk }: { risk: 'Low' | 'Medium' | 'High' }) {
  const levels = [
    { label: 'Low', active: risk === 'Low', color: 'bg-success' },
    { label: 'Medium', active: risk === 'Medium', color: 'bg-warning' },
    { label: 'High', active: risk === 'High', color: 'bg-destructive' },
  ];
  return (
    <div className="flex items-center gap-1.5">
      {levels.map((l) => (
        <div
          key={l.label}
          className={cn(
            'h-1 flex-1 rounded-full transition-all duration-300',
            l.active ? l.color : 'bg-muted'
          )}
        />
      ))}
    </div>
  );
}

export function AnalysisCardItem({
  card,
  index,
}: {
  card: AnalysisCard;
  index: number;
}) {
  const Icon = iconMap[card.icon] ?? HeartHandshake;
  const accent = accentMap[card.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: easeOut }}
      whileHover={{ y: -3 }}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border/30 bg-card p-6 shadow-soft transition-all duration-300 hover:border-border/50 hover:shadow-card',
        accent.glow
      )}
    >
      {/* Subtle top accent line on hover */}
      <div className={cn('absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100', accent.text)} />

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110',
            accent.bg,
            accent.text,
            accent.ring
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-[13px] font-semibold tracking-tight text-foreground">
          {card.title}
        </h3>
      </div>

      {/* Values with bars */}
      {card.values && (
        <div className="space-y-3.5">
          {card.values.map((v) => (
            <div key={v.label}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium text-foreground">
                  {v.label}
                </span>
                <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                  {v.confidence}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className={cn('h-full rounded-full bg-gradient-to-r', accent.barGradient)}
                  initial={{ width: 0 }}
                  animate={{ width: `${v.confidence}%` }}
                  transition={{ duration: 0.9, ease: easeOut, delay: 0.25 + index * 0.08 }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lines with checkmarks */}
      {card.lines && !card.values && !card.primary && !card.risk && (
        <ul className="space-y-3">
          {card.lines.map((line) => (
            <li key={line} className="flex items-center gap-3">
              <div className={cn('flex h-5 w-5 items-center justify-center rounded-md', accent.bg)}>
                <Check className={cn('h-3 w-3', accent.text)} />
              </div>
              <span className="text-[13px] text-foreground">{line}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Primary (decision maker) */}
      {card.primary && (
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-foreground">
            {card.primary}
          </p>
          {card.lines && (
            <div className="mt-3 flex flex-wrap gap-2">
              {card.lines.map((line) => (
                <span
                  key={line}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[11px] font-medium',
                    accent.bg,
                    accent.text
                  )}
                >
                  {line}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Confidence ring */}
      {card.confidence !== undefined && (
        <div className="flex items-center justify-center pt-2">
          <ConfidenceRing value={card.confidence} strokeClass={accent.stroke} />
        </div>
      )}

      {/* Risk */}
      {card.risk && (
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-lg px-3 py-1.5 text-[13px] font-semibold',
                accent.bg,
                accent.text
              )}
            >
              {card.risk}
            </span>
          </div>
          <RiskMeter risk={card.risk} />
          {card.lines && (
            <ul className="space-y-2 pt-1">
              {card.lines.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <div className={cn('h-1.5 w-1.5 rounded-full', accent.dot)} />
                  <span className="text-[12px] text-muted-foreground">{line}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function AnalysisGrid({ cards }: { cards: AnalysisCard[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, i) => (
        <AnalysisCardItem key={card.id} card={card} index={i} />
      ))}
    </div>
  );
}
