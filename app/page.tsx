'use client';

import { useRef } from 'react';
import { Hero } from '@/components/koda/hero';
import { Workspace } from '@/components/koda/workspace';

export default function Home() {
  const demoRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen bg-background">
      <Hero onTryDemo={scrollToDemo} onSeeWorkflow={scrollToDemo} />
      <div ref={demoRef} className="scroll-mt-0">
        <Workspace />
      </div>
    </main>
  );
}
