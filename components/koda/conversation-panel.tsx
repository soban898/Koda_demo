'use client';

import { motion } from 'framer-motion';
import { UserRound, HandHeart, Sparkles, ArrowUp, Waves, CheckCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ConversationMessage } from '@/lib/mock-data';

const easeOut = [0.22, 1, 0.36, 1] as const;

function Avatar({ role }: { role: 'patient' | 'advocate' }) {
  const isPatient = role === 'patient';
  return (
    <div
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold tracking-tight transition-transform duration-200 hover:scale-105',
        isPatient
          ? 'bg-primary/[0.05] text-primary ring-1 ring-primary/8'
          : 'bg-gradient-to-br from-accent to-primary text-primary-foreground shadow-glow'
      )}
    >
      {isPatient ? 'MC' : <HandHeart className="h-[17px] w-[17px]" />}
    </div>
  );
}

export function ConversationPanel({
  messages,
}: {
  messages: ConversationMessage[];
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/30 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/[0.05] text-primary ring-1 ring-primary/8">
              <UserRound className="h-[18px] w-[18px]" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-card" />
          </div>
          <div>
            <h2 className="font-display text-[15px] font-semibold tracking-tight text-foreground">
              Patient Conversation
            </h2>
            <p className="text-[12px] text-muted-foreground">
              Margaret Chen · Session recorded today
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-success/[0.05] px-2.5 py-1 text-[11px] font-semibold text-success ring-1 ring-success/8">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Live
        </span>
      </div>

      {/* Messages */}
      <div className="scrollbar-thin flex-1 space-y-5 overflow-y-auto px-6 py-8">
        {/* Date separator */}
        <div className="flex items-center gap-3 pb-2">
          <span className="h-px flex-1 bg-border/25" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/35">
            Today · 10:42 AM
          </span>
          <span className="h-px flex-1 bg-border/25" />
        </div>

        {messages.map((msg, i) => {
          const isPatient = msg.role === 'patient';
          const showReceipt = !isPatient && i === messages.length - 1;
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: easeOut }}
              className={cn('flex gap-3', isPatient ? '' : 'flex-row-reverse')}
            >
              <Avatar role={msg.role} />
              <div className={cn('min-w-0 max-w-[78%]', isPatient ? '' : 'text-right')}>
                <div
                  className={cn(
                    'mb-1.5 flex items-center gap-2',
                    isPatient ? '' : 'flex-row-reverse'
                  )}
                >
                  <span className="text-[12px] font-semibold text-foreground">
                    {msg.author}
                  </span>
                  <span className="text-[11px] tabular-nums text-muted-foreground/50">
                    {msg.time}
                  </span>
                </div>
                <div
                  className={cn(
                    'inline-block rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed transition-all duration-300',
                    isPatient
                      ? 'rounded-tl-md border border-border/30 bg-card text-card-foreground shadow-soft hover:shadow-card hover:border-border/50'
                      : 'rounded-tr-md bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow'
                  )}
                >
                  {msg.content}
                </div>
                {showReceipt && (
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted-foreground/40">
                    <CheckCheck className="h-3 w-3" />
                    <span>Sent</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Typing indicator */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: messages.length * 0.1 + 0.3, duration: 0.4, ease: easeOut }}
          className="flex items-center gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/[0.05] text-accent ring-1 ring-accent/8">
            <Sparkles className="h-[17px] w-[17px]" />
          </div>
          <div className="rounded-2xl rounded-tl-md border border-border/30 bg-card px-4 py-3 shadow-soft">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((j) => (
                <motion.span
                  key={j}
                  className="h-1.5 w-1.5 rounded-full bg-muted-foreground/35"
                  animate={{ y: [0, -4, 0], opacity: [0.3, 0.8, 0.3] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: j * 0.15,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Input */}
      <div className="border-t border-border/30 px-6 py-4">
        <div className="group flex items-center gap-2.5 rounded-xl border border-border/30 bg-muted/20 px-4 py-3 transition-all focus-within:border-primary/15 focus-within:bg-card focus-within:ring-2 focus-within:ring-primary/6">
          <Waves className="h-4 w-4 text-muted-foreground/35 transition-colors group-focus-within:text-primary/50" />
          <input
            disabled
            placeholder="Type a follow-up question..."
            className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground/45 focus:outline-none"
          />
          <span className="flex items-center gap-1 rounded-lg bg-primary/[0.05] px-2 py-1 text-[10px] font-semibold text-primary ring-1 ring-primary/8">
            <Sparkles className="h-3 w-3" />
            AI assist
          </span>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow transition-transform duration-200 active:scale-90 hover:shadow-glow-lg">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
