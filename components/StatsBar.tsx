'use client';
// components/StatsBar.tsx

import { motion } from 'framer-motion';
import { Clock, Target, TrendingUp, Award } from 'lucide-react';

const stats = [
  { icon: Clock, label: 'Hours This Week', value: '12.5', unit: 'hrs', color: '#6366f1' },
  { icon: Target, label: 'Goals Met', value: '8', unit: '/10', color: '#06b6d4' },
  { icon: TrendingUp, label: 'Weekly XP', value: '2,840', unit: 'xp', color: '#8b5cf6' },
  { icon: Award, label: 'Certificates', value: '3', unit: 'earned', color: '#f59e0b' },
];

export function StatsBar() {
  return (
    <article
      className="rounded-2xl p-5 h-full flex flex-col justify-between"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
        This Week
      </h3>
      <div className="flex flex-col gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.07 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${stat.color}1a` }}
              >
                <Icon size={14} style={{ color: stat.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </p>
                <p className="text-base font-bold leading-tight" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
                  {stat.value}
                  <span className="text-xs font-normal ml-1" style={{ color: 'var(--text-muted)' }}>
                    {stat.unit}
                  </span>
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}
