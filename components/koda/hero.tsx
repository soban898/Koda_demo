'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  Zap,
  Stethoscope,
  Check,
  TrendingUp,
  Star,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Conversation Analysis',
    desc: 'Understand patient values in real time',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance-Ready',
    desc: 'Advance directives & proxy tracking',
  },
  {
    icon: Zap,
    title: '10× Faster Planning',
    desc: 'From hours of notes to structured plans',
  },
];

const trustLogos = ['Mayo Clinic', 'Cleveland Clinic', 'Kaiser Permanente', 'Mount Sinai'];

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero({
  onTryDemo,
  onSeeWorkflow,
}: {
  onTryDemo: () => void;
  onSeeWorkflow: () => void;
}) {
  return (
    <section className="relative overflow-hidden bg-mesh noise">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute left-1/2 top-0 h-[520px] w-[880px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/[0.07] blur-[180px] animate-aurora" />
      <div className="absolute right-[6%] top-[15%] h-[360px] w-[360px] rounded-full bg-accent/[0.05] blur-[150px] animate-aurora" style={{ animationDelay: '5s' }} />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-28 lg:pt-40 lg:pb-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mx-auto mb-10 flex w-fit items-center gap-2.5 rounded-full border border-border/50 glass px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          AI-powered care planning
          <span className="h-3 w-px bg-border" />
          <span className="font-semibold text-foreground">Now in demo</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
          className="mx-auto max-w-3xl text-center font-display text-[3.25rem] font-bold leading-[1.03] tracking-[-0.04em] text-foreground text-balance sm:text-6xl lg:text-[4.75rem]"
        >
          AI Care Planning
          <br />
          <span className="gradient-text">Assistant</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.15 }}
          className="mx-auto mt-9 max-w-xl text-center text-[1.125rem] leading-relaxed text-muted-foreground text-pretty"
        >
          Help patient advocates prepare personalized care plans faster with
          AI-powered conversation analysis.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.25 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={onTryDemo}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-primary to-accent px-8 py-4 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-[1.03] active:scale-[0.98]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            Try Demo
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={onSeeWorkflow}
            className="inline-flex items-center gap-2 rounded-xl border border-border/50 glass px-8 py-4 text-sm font-semibold text-foreground shadow-soft transition-all duration-300 hover:border-primary/15 hover:shadow-card active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5 fill-primary text-primary" />
            See Workflow
          </button>
        </motion.div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mt-16 flex max-w-2xl flex-col items-center gap-5"
        >
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
            ))}
            <span className="ml-2 text-xs font-medium text-muted-foreground">
              Trusted by care teams at leading health systems
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 opacity-40">
            {trustLogos.map((logo) => (
              <span key={logo} className="font-display text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80">
                {logo}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: easeOut }}
          className="relative mx-auto mt-28 max-w-5xl"
        >
          {/* Glow behind mockup */}
          <div className="absolute -inset-10 rounded-[3rem] bg-gradient-to-br from-primary/[0.07] via-accent/[0.03] to-transparent blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-border/40 glass shadow-float">
            {/* Browser bar */}
            <div className="flex items-center gap-3 border-b border-border/40 px-5 py-3.5">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/30" />
                <span className="h-3 w-3 rounded-full bg-amber-400/40" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/40" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-lg bg-background/40 px-4 py-1.5 text-xs text-muted-foreground">
                <HeartPulse className="h-3.5 w-3.5 text-primary" />
                koda.care/workspace
              </div>
              <div className="w-14" />
            </div>

            {/* Mockup content */}
            <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
              {/* Left: conversation */}
              <div className="border-b border-border/40 p-8 md:border-b-0 md:border-r">
                <div className="mb-7 flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-primary" />
                  <span className="text-xs font-semibold text-foreground">
                    Patient Conversation
                  </span>
                  <span className="ml-auto flex items-center gap-1.5 text-[11px] font-medium text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-soft" />
                    Live
                  </span>
                </div>
                <div className="space-y-4">
                  {[
                    "I'm mostly worried about becoming a burden on my family.",
                    'I would rather stay at home if possible.',
                    'My daughter Sarah usually makes medical decisions with me.',
                  ].map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.12, duration: 0.5, ease: easeOut }}
                      className="rounded-xl rounded-tl-sm border border-border/40 bg-card/40 px-4 py-3 text-[13px] leading-relaxed text-foreground shadow-soft"
                    >
                      {msg}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: analysis */}
              <div className="p-8">
                <div className="mb-7 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold text-foreground">
                    AI Analysis
                  </span>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Independence', val: 96 },
                    { label: 'Comfort-focused care', val: 92 },
                    { label: 'Family involvement', val: 88 },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.12, duration: 0.5, ease: easeOut }}
                    >
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">{item.label}</span>
                        <span className="font-semibold tabular-nums text-muted-foreground">
                          {item.val}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ delay: 0.8 + i * 0.12, duration: 0.9, ease: easeOut }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5, ease: easeOut }}
            className="absolute -left-6 top-1/3 hidden rounded-xl border border-border/40 glass p-4 shadow-float lg:block animate-float"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                <Check className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-foreground">Proxy confirmed</p>
                <p className="text-[10px] text-muted-foreground">Sarah Thompson</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.5, ease: easeOut }}
            className="absolute -right-6 bottom-1/4 hidden rounded-xl border border-border/40 glass p-4 shadow-float lg:block animate-float"
            style={{ animationDelay: '2s' }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-foreground">94% confidence</p>
                <p className="text-[10px] text-muted-foreground">Analysis complete</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: easeOut }}
          className="mx-auto mt-24 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.5, ease: easeOut }}
                whileHover={{ y: -4 }}
                className="group rounded-xl border border-border/40 glass-card p-7 shadow-soft transition-all duration-300 hover:border-primary/10 hover:shadow-card"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/[0.05] text-primary ring-1 ring-primary/8 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/[0.08]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
