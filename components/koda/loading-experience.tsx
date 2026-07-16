'use client';

import { motion } from 'framer-motion';
import { Sparkles, Check, Brain, Heart, Lightbulb, FileCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { loadingSteps } from '@/lib/mock-data';

const easeOut = [0.22, 1, 0.36, 1] as const;

const stepIcons = [Brain, Heart, Lightbulb, FileCheck];

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-primary"
          animate={{ y: [0, -6, 0], opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.12,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function SkeletonBlock({ width, height, delay }: { width: string; height: string; delay: number }) {
  return (
    <div
      className="shimmer-bg rounded-lg"
      style={{
        width,
        height,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export function LoadingExperience({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const stepDuration = 750;
    const timers = loadingSteps.map((_, i) =>
      setTimeout(() => setCurrentStep(i), i * stepDuration)
    );
    const done = setTimeout(onComplete, loadingSteps.length * stepDuration + 200);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [onComplete]);

  const progress = ((currentStep + 1) / loadingSteps.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-xl"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/30 glass shadow-float">
        {/* Ambient glow */}
        <div className="absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-primary/[0.05] blur-3xl" />

        {/* Icon + title */}
        <div className="relative mb-10 flex flex-col items-center pt-12 text-center">
          <div className="relative mb-7">
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="h-6 w-6" />
            </motion.div>
            <motion.div
              className="absolute inset-0 rounded-2xl bg-primary/20 blur-lg"
              animate={{ opacity: [0.12, 0.35, 0.12] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Orbiting dots */}
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-primary/35"
                style={{
                  top: '50%',
                  left: '50%',
                  marginLeft: '-3px',
                  marginTop: '-3px',
                }}
                animate={{
                  rotate: 360,
                  x: 34 * Math.cos((i * 2 * Math.PI) / 3),
                  y: 34 * Math.sin((i * 2 * Math.PI) / 3),
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            AI is analyzing the conversation
          </h3>
          <div className="mt-3.5">
            <ThinkingDots />
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative mb-8 px-12">
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: easeOut }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="relative space-y-3 px-12">
          {loadingSteps.map((step, i) => {
            const isDone = i < currentStep;
            const isActive = i === currentStep;
            const StepIcon = stepIcons[i] ?? Sparkles;
            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3, ease: easeOut }}
                className="flex items-center gap-3"
              >
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isDone
                      ? 'bg-success text-success-foreground'
                      : isActive
                        ? 'bg-primary/10 text-primary'
                        : 'bg-muted text-muted-foreground/25'
                  }`}
                >
                  {isDone ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <Check className="h-3 w-3" />
                    </motion.span>
                  ) : isActive ? (
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-primary"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  ) : (
                    <StepIcon className="h-2.5 w-2.5" />
                  )}
                </div>
                <span
                  className={`text-[13px] transition-colors duration-300 ${
                    isDone
                      ? 'text-muted-foreground'
                      : isActive
                        ? 'font-medium text-foreground'
                        : 'text-muted-foreground/35'
                  }`}
                >
                  {step}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Skeleton preview - matching content layout */}
        <div className="relative mt-9 px-12 pb-12">
          <div className="space-y-3 rounded-xl border border-border/20 bg-muted/10 p-6">
            <SkeletonBlock width="40%" height="12px" delay={0} />
            <div className="h-2" />
            <SkeletonBlock width="90%" height="10px" delay={0.1} />
            <SkeletonBlock width="75%" height="10px" delay={0.2} />
            <SkeletonBlock width="85%" height="10px" delay={0.3} />
            <SkeletonBlock width="55%" height="10px" delay={0.4} />
            <div className="h-3" />
            <div className="flex gap-2">
              <SkeletonBlock width="80px" height="24px" delay={0.5} />
              <SkeletonBlock width="80px" height="24px" delay={0.55} />
              <SkeletonBlock width="100px" height="24px" delay={0.6} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
