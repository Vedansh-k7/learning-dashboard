'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

function generateActivityData() {
  const data = [];
  const seed = 12345;
  for (let i = 63; i >= 0; i--) {
    const d = new Date('2026-06-04');
    d.setDate(d.getDate() - i);
    const val = ((seed * (i + 1) * 9301 + 49297) % 233280) / 233280;
    data.push({
      date: d.toISOString().split('T')[0],
      count: val > 0.35 ? Math.floor(val * 5) + 1 : 0,
    });
  }
  return data;
}

const activityData = generateActivityData();

function getColor(count: number) {
  if (count === 0) return 'var(--bg-elevated)';
  if (count === 1) return 'rgba(99, 102, 241, 0.25)';
  if (count === 2) return 'rgba(99, 102, 241, 0.45)';
  if (count === 3) return 'rgba(99, 102, 241, 0.65)';
  return 'rgba(99, 102, 241, 0.9)';
}

export function ActivityTile() {
  const weeks = [];
  for (let i = 0; i < activityData.length; i += 7) {
    weeks.push(activityData.slice(i, i + 7));
  }

  const totalSessions = activityData.filter((d) => d.count > 0).length;

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5 h-full min-h-[220px] flex flex-col gap-4"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-primary)' }}
          >
            <Activity size={15} />
          </div>
          <div>
            <h3 className="text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
              Learning Activity
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {totalSessions} active days
            </p>
          </div>
        </div>
        <span className="text-xs px-2 py-1 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
          Last 9 weeks
        </span>
      </div>

      {/* Contribution grid */}
      <div className="flex gap-1 flex-1 items-end">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1 flex-1">
            {week.map((day, di) => (
              <motion.div
                key={day.date}
                title={`${day.date}: ${day.count} session${day.count !== 1 ? 's' : ''}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: (wi * 7 + di) * 0.008,
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }}
                className="rounded-sm cursor-pointer transition-transform hover:scale-125"
                style={{
                  height: '12px',
                  backgroundColor: getColor(day.count),
                  border: '1px solid rgba(255,255,255,0.03)',
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 justify-end">
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className="w-2.5 h-2.5 rounded-sm"
            style={{ backgroundColor: getColor(level) }}
          />
        ))}
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>More</span>
      </div>
    </article>
  );
}
