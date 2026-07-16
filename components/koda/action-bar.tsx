'use client';

import { FileText, Download, Copy, Loader2, Check } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type ActionButtonProps = {
  variant: 'primary' | 'outline' | 'ghost';
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  loading?: boolean;
  copied?: boolean;
  onClick?: () => void;
};

function ActionButton({
  variant,
  icon: Icon,
  label,
  loading,
  copied,
  onClick,
}: ActionButtonProps) {
  const base =
    'group relative inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[13px] font-semibold transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60';
  const variants = {
    primary:
      'bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg hover:brightness-[1.03]',
    outline:
      'border border-border/40 bg-card/40 text-foreground hover:border-primary/15 hover:bg-card hover:shadow-soft',
    ghost:
      'text-muted-foreground hover:bg-muted/40 hover:text-foreground',
  };
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={cn(base, variants[variant])}
    >
      {variant === 'primary' && !loading && (
        <span className="absolute inset-0 -translate-x-full rounded-xl bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.span
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Loader2 className="h-4 w-4 animate-spin" />
            {label}
          </motion.span>
        ) : copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Check className="h-4 w-4 text-success" />
            {label}
          </motion.span>
        ) : (
          <motion.span
            key="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Icon className="h-4 w-4" />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function ActionBar({
  onGenerate,
  isGenerating,
}: {
  onGenerate: () => void;
  isGenerating: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ActionButton
        variant="primary"
        icon={FileText}
        label={isGenerating ? 'Generating...' : 'Generate Care Summary'}
        loading={isGenerating}
        onClick={onGenerate}
      />
      <ActionButton variant="outline" icon={Download} label="Export PDF" />
      <ActionButton
        variant="ghost"
        icon={Copy}
        label={copied ? 'Copied!' : 'Copy Summary'}
        copied={copied}
        onClick={handleCopy}
      />
    </div>
  );
}
