'use client';

import { Search, Bell, ChevronDown, Command, Plus } from 'lucide-react';

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/30 glass-header px-5 lg:px-8">
      {/* Search */}
      <div className="group relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/40 transition-colors group-focus-within:text-primary" />
        <input
          type="text"
          placeholder="Search conversations, patients, insights..."
          className="h-10 w-full rounded-xl border border-border/40 bg-card/30 pl-10 pr-16 text-sm text-foreground placeholder:text-muted-foreground/45 transition-all focus:border-primary/20 focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/6"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded-md border border-border/40 bg-muted/30 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70 sm:flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2">
        {/* New button */}
        <button className="hidden items-center gap-1.5 rounded-xl border border-border/40 bg-card/30 px-3.5 py-2.5 text-[13px] font-semibold text-foreground transition-all hover:border-primary/15 hover:bg-card hover:shadow-soft active:scale-[0.98] sm:flex">
          <Plus className="h-4 w-4 text-primary" />
          New
        </button>

        {/* Notifications */}
        <button className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/30 bg-card/30 text-muted-foreground transition-all hover:border-primary/15 hover:bg-card hover:text-foreground active:scale-95">
          <Bell className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105" />
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/50 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
          </span>
        </button>

        {/* Divider */}
        <div className="mx-1 h-6 w-px bg-border/30" />

        {/* Profile */}
        <button className="group flex items-center gap-2.5 rounded-xl border border-border/30 bg-card/30 py-1.5 pl-1.5 pr-3 transition-all hover:border-primary/15 hover:bg-card hover:shadow-soft active:scale-[0.98]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-[11px] font-bold tracking-tight text-primary-foreground shadow-glow">
            DR
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <p className="text-xs font-semibold text-foreground">Dr. Rivera</p>
            <p className="text-[11px] text-muted-foreground">Patient Advocate</p>
          </div>
          <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-y-0.5 sm:block" />
        </button>
      </div>
    </header>
  );
}
