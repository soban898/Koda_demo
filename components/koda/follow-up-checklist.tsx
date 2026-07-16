'use client';

import { motion } from 'framer-motion';
import { Check, Circle, ListChecks } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FollowUpQuestion } from '@/lib/mock-data';

const easeOut = [0.22, 1, 0.36, 1] as const;

const categoryColors: Record<string, string> = {
  'Care Preferences': 'bg-primary/[0.05] text-primary',
  Legal: 'bg-violet-500/[0.05] text-violet-500',
};

function MiniProgressRing({ value, total }: { value: number; total: number }) {
  const pct = (value / total) * 100;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div className="relative h-11 w-11">
      <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={radius} fill="none" strokeWidth="3" className="stroke-border/40" />
        <motion.circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: easeOut, delay: 0.2 }}
          className="stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold tabular-nums text-foreground">
          {value}/{total}
        </span>
      </div>
    </div>
  );
}

export function FollowUpChecklist({
  questions,
}: {
  questions: FollowUpQuestion[];
}) {
  const completed = questions.filter((q) => q.done).length;
  const pct = (completed / questions.length) * 100;

  return (
    <div className="rounded-xl border border-border/30 bg-card p-8 shadow-soft">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/[0.05] text-primary ring-1 ring-primary/8">
            <ListChecks className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-tight text-foreground">
              Suggested Follow-up Questions
            </h3>
            <p className="text-[12px] text-muted-foreground">
              AI-generated based on conversation analysis
            </p>
          </div>
        </div>
        <MiniProgressRing value={completed} total={questions.length} />
      </div>

      {/* Progress bar */}
      <div className="mb-7">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/50">
            Completion
          </span>
          <span className="text-[11px] font-bold tabular-nums text-foreground">
            {Math.round(pct)}%
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, ease: easeOut, delay: 0.3 }}
          />
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {questions.map((q, i) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4, ease: easeOut }}
            whileHover={{ y: -2 }}
            className={cn(
              'group flex items-start gap-3.5 rounded-xl border p-5 transition-all duration-200',
              q.done
                ? 'border-success/10 bg-success/[0.015]'
                : 'border-border/30 bg-card hover:border-primary/12 hover:shadow-soft'
            )}
          >
            <div
              className={cn(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-all duration-200',
                q.done
                  ? 'bg-success text-success-foreground shadow-soft'
                  : 'border border-border bg-muted/20 text-transparent group-hover:border-primary/20'
              )}
            >
              {q.done ? (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.07 + 0.15, type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Check className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <Circle className="h-2.5 w-2.5 text-muted-foreground/25" />
              )}
            </div>
            <div className="min-w-0">
              <p
                className={cn(
                  'text-[13px] font-medium leading-snug',
                  q.done ? 'text-muted-foreground line-through decoration-muted-foreground/20' : 'text-foreground'
                )}
              >
                {q.text}
              </p>
              <span
                className={cn(
                  'mt-2.5 inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                  categoryColors[q.category] ?? 'bg-muted text-muted-foreground'
                )}
              >
                {q.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
