'use client';
import { motion } from 'framer-motion';
import { HeroTile } from './HeroTile';
import { CourseCard, FALLBACK_COURSES } from './CourseCard';
import { ActivityTile } from './ActivityTile';
import { StatsBar } from './StatsBar';
import type { Course } from '@/types';
import { Bell, Search } from 'lucide-react';

interface BentoGridProps {
  courses: Course[] | null;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } },
};

export function BentoGrid({ courses }: BentoGridProps) {
  const displayCourses = courses && courses.length > 0 ? courses : FALLBACK_COURSES;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}
      >
        <div>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '4px' }}>Student Portal</p>
          <h2 style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>Dashboard</h2>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <Search size={15} />
          </button>
          <button style={{ width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', cursor: 'pointer', position: 'relative' }}>
            <Bell size={15} />
            <span style={{ position: 'absolute', top: '8px', right: '8px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
          </button>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <motion.div variants={container} initial="hidden" animate="show" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        
        {/* Hero tile - 2 cols */}
        <motion.div variants={item} style={{ gridColumn: 'span 2' }}>
          <HeroTile name="Aryan" streak={14} />
        </motion.div>

        {/* Stats */}
        <motion.div variants={item}>
          <StatsBar />
        </motion.div>

        {/* Course tiles */}
        {displayCourses.map((course, i) => (
          <motion.div key={course.id} variants={item}>
            <CourseCard course={course} index={i} />
          </motion.div>
        ))}

        {/* Activity tile - 2 cols */}
        <motion.div variants={item} style={{ gridColumn: 'span 2' }}>
          <ActivityTile />
        </motion.div>

        {/* Quick actions */}
        <motion.div variants={item}>
          <QuickActions />
        </motion.div>

      </motion.div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { label: 'Resume Course', emoji: '▶️' },
    { label: 'Practice Quiz', emoji: '🧠' },
    { label: 'Study Room', emoji: '👥' },
    { label: 'View Roadmap', emoji: '🗺️' },
  ];
  return (
    <article style={{ borderRadius: '16px', padding: '20px', height: '100%', minHeight: '200px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h3 style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600 }}>Quick Actions</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', flex: 1 }}>
        {actions.map((action) => (
          <motion.button key={action.label} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 500, backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <span style={{ fontSize: '20px' }}>{action.emoji}</span>
            {action.label}
          </motion.button>
        ))}
      </div>
    </article>
  );
}