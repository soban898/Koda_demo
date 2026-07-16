'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  MessageSquareText,
  Sparkles,
  FileText,
  Settings,
  HeartPulse,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import { Sidebar } from '@/components/koda/sidebar';
import { TopNav } from '@/components/koda/top-nav';
import { ConversationPanel } from '@/components/koda/conversation-panel';
import { AnalysisGrid } from '@/components/koda/analysis-card';
import { FollowUpChecklist } from '@/components/koda/follow-up-checklist';
import { SummaryCard } from '@/components/koda/summary-card';
import { ActionBar } from '@/components/koda/action-bar';
import { LoadingExperience } from '@/components/koda/loading-experience';
import {
  conversation,
  analysisCards,
  followUpQuestions,
  aiSummary,
  navItems,
} from '@/lib/mock-data';

const iconMap: Record<string, LucideIcon> = {
  MessageSquareText,
  Sparkles,
  FileText,
  Settings,
};

const navItemsWithIcons = navItems.map((item) => ({
  ...item,
  icon: iconMap[item.icon],
  badge: item.id === 'analysis' ? '5' : item.id === 'summary' ? '1' : undefined,
}));

const easeOut = [0.22, 1, 0.36, 1] as const;

const stats = [
  {
    icon: MessageSquareText,
    label: 'Messages analyzed',
    value: '6',
    sub: 'in this session',
    accent: 'text-primary bg-primary/[0.05] ring-primary/8',
    spark: [40, 55, 45, 70, 60, 85, 75],
    sparkColor: 'stroke-primary',
  },
  {
    icon: TrendingUp,
    label: 'AI confidence',
    value: '94%',
    sub: 'high accuracy',
    accent: 'text-success bg-success/[0.05] ring-success/8',
    spark: [60, 65, 70, 75, 80, 88, 94],
    sparkColor: 'stroke-success',
  },
  {
    icon: ShieldCheck,
    label: 'Risk level',
    value: 'Medium',
    sub: '2 items pending',
    accent: 'text-warning bg-warning/[0.05] ring-warning/8',
    spark: [50, 45, 55, 50, 60, 55, 50],
    sparkColor: 'stroke-warning',
  },
  {
    icon: Clock,
    label: 'Session duration',
    value: '8 min',
    sub: 'recorded today',
    accent: 'text-accent bg-accent/[0.05] ring-accent/8',
    spark: [30, 40, 35, 50, 45, 55, 60],
    sparkColor: 'stroke-accent',
  },
];

function Sparkline({ data, colorClass }: { data: number[]; colorClass: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((v - min) / range) * 100;
    return `${x},${y}`;
  });
  return (
    <svg className="h-8 w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        points={points.join(' ')}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={colorClass}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/[0.05] text-[10px] font-bold text-primary ring-1 ring-primary/8">
        {number}
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/40">
        {children}
      </span>
      <span className="h-px flex-1 bg-border/20" />
    </div>
  );
}

export function Workspace() {
  const [activeNav, setActiveNav] = useState('analysis');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(true);

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowLoading(true);
    setHasGenerated(false);
  };

  const handleLoadingComplete = () => {
    setShowLoading(false);
    setIsGenerating(false);
    setHasGenerated(true);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        active={activeNav}
        onSelect={setActiveNav}
        items={navItemsWithIcons}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav />

        <main className="scrollbar-thin flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-8 py-12 lg:px-14 lg:py-14">
            {/* Breadcrumb + header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut }}
              className="mb-14"
            >
              <div className="mb-5 flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
                <HeartPulse className="h-3.5 w-3.5 text-primary" />
                <span>Workspace</span>
                <ChevronRight className="h-3 w-3 text-muted-foreground/25" />
                <span className="font-medium text-foreground">Margaret Chen</span>
              </div>
              <h1 className="font-display text-[34px] font-bold tracking-[-0.03em] text-foreground">
                AI Analysis Workspace
              </h1>
              <p className="mt-2.5 text-[14px] text-muted-foreground">
                Review the patient conversation and AI-generated care insights below.
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut, delay: 0.1 }}
              className="mb-14 grid grid-cols-2 gap-5 lg:grid-cols-4"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.4, ease: easeOut }}
                    className="group rounded-xl border border-border/30 bg-card p-6 shadow-soft transition-all duration-300 hover:border-border/50 hover:shadow-card"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 ${stat.accent}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="h-8 w-16 opacity-60 transition-opacity group-hover:opacity-100">
                        <Sparkline data={stat.spark} colorClass={stat.sparkColor} />
                      </div>
                    </div>
                    <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground/50">
                      {stat.sub}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

            <AnimatePresence mode="wait">
              {showLoading ? (
                <motion.div
                  key="loading"
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="flex min-h-[60vh] items-center justify-center py-12"
                >
                  <LoadingExperience onComplete={handleLoadingComplete} />
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-16"
                >
                  {/* Conversation + Analysis */}
                  <div className="grid grid-cols-1 gap-8 xl:grid-cols-5">
                    <div className="xl:col-span-2">
                      <SectionLabel number="01">Patient Conversation</SectionLabel>
                      <div className="h-[640px] overflow-hidden rounded-xl border border-border/30 bg-card shadow-soft">
                        <ConversationPanel messages={conversation} />
                      </div>
                    </div>
                    <div className="xl:col-span-3">
                      <SectionLabel number="02">AI Analysis</SectionLabel>
                      <AnalysisGrid cards={analysisCards} />
                    </div>
                  </div>

                  {/* Follow-up */}
                  <div>
                    <SectionLabel number="03">Recommendations</SectionLabel>
                    <FollowUpChecklist questions={followUpQuestions} />
                  </div>

                  {/* Summary */}
                  {hasGenerated && (
                    <div>
                      <SectionLabel number="04">Care Plan Summary</SectionLabel>
                      <SummaryCard summary={aiSummary} />
                    </div>
                  )}

                  {/* Action bar */}
                  <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-border/30 glass-card p-7 shadow-soft">
                    <div>
                      <p className="text-[14px] font-semibold text-foreground">
                        Ready to finalize the care plan?
                      </p>
                      <p className="mt-1.5 text-[12px] text-muted-foreground">
                        Generate a comprehensive summary or export for the care team.
                      </p>
                    </div>
                    <ActionBar
                      onGenerate={handleGenerate}
                      isGenerating={isGenerating}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
