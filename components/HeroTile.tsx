'use client';
// components/HeroTile.tsx

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Star } from 'lucide-react';

interface HeroTileProps {
  name?: string;
  streak?: number;
}

export function HeroTile({ name = 'Aryan', streak = 14 }: HeroTileProps) {
  const [greeting, setGreeting] = useState('Good afternoon');

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');
  }, []);

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-6 h-full min-h-[200px] flex flex-col justify-between"
      style={{
        border: '1px solid var(--border-subtle)',
        background: `radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 20%, rgba(139, 92, 246, 0.12) 0%, transparent 50%),
          var(--bg-card)`,
      }}
    >
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--accent-primary)' }} />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
          style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.25)' }}
        >
          <Zap size={10} />
          Learning Streak Active
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
          {greeting},
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
          {name} 👋
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          You have 3 lessons due today. Keep the momentum!
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, type: 'spring', stiffness: 300 }}
        className="relative z-10 flex items-center gap-4 pt-4 border-t"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
            <Flame size={16} color="white" />
          </div>
          <div>
            <p className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>{streak}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>day streak</p>
          </div>
        </div>
        <div className="flex gap-1.5 items-center">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: i < 5 ? '#f59e0b' : 'var(--bg-elevated)' }} />
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1" style={{ color: '#fbbf24' }}>
          <Star size={14} fill="currentColor" />
          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>1,240 pts</span>
        </div>
      </motion.div>
    </article>
  );
}