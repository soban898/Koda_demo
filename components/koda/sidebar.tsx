'use client';

import { HeartPulse, ChevronsUpDown, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
};

export function Sidebar({
  active,
  onSelect,
  items,
}: {
  active: string;
  onSelect: (id: string) => void;
  items: NavItem[];
}) {
  return (
    <aside className="hidden w-[264px] shrink-0 flex-col border-r border-border/30 glass lg:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow">
          <HeartPulse className="h-[18px] w-[18px]" />
        </div>
        <div className="leading-tight">
          <p className="font-display text-[15px] font-bold tracking-tight text-foreground">
            Koda
          </p>
          <p className="text-[11px] font-medium text-muted-foreground">
            Care Assistant
          </p>
        </div>
      </div>

      {/* Workspace switcher */}
      <div className="px-3 pt-2">
        <button className="group flex w-full items-center gap-2.5 rounded-lg border border-border/40 bg-card/30 px-3 py-2.5 text-left transition-colors hover:border-border/60 hover:bg-card/50">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/15 text-xs font-bold text-primary">
            MC
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[12px] font-semibold text-foreground">
              Margaret Chen
            </p>
            <p className="truncate text-[10px] text-muted-foreground">
              Active workspace
            </p>
          </div>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-muted-foreground" />
        </button>
      </div>

      {/* Nav */}
      <nav className="mt-5 flex flex-1 flex-col gap-0.5 px-3">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/35">
          Workspace
        </p>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={cn(
                'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors duration-150',
                isActive
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-primary/[0.05]"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-bar"
                  className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <Icon
                className={cn(
                  'relative h-[17px] w-[17px] transition-colors duration-150',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground/70 group-hover:text-foreground'
                )}
              />
              <span className="relative">{item.label}</span>
              {item.badge && (
                <span className={cn(
                  'relative ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'bg-muted text-muted-foreground'
                )}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer card */}
      <div className="m-3 overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-primary/[0.025] to-accent/[0.025] p-4">
        <div className="mb-2.5 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            Demo Mode
          </p>
        </div>
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          Explore the AI care planning workspace with sample patient data.
        </p>
      </div>
    </aside>
  );
}
