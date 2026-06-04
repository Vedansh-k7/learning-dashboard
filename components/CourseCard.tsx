'use client';
// components/CourseCard.tsx

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  Code2, Database, FileCode, Globe, Cpu, Lock,
  Layers, Terminal, BookOpen, Rocket, Flame, Zap
} from 'lucide-react';
import type { Course } from '@/types';

// Icon map — matches icon_name from Supabase
const iconMap: Record<string, React.ElementType> = {
  Code2, Database, FileCode, Globe, Cpu, Lock,
  Layers, Terminal, BookOpen, Rocket, Flame, Zap,
};

const meshClasses = ['mesh-1', 'mesh-2', 'mesh-3', 'mesh-4'];

interface CourseCardProps {
  course: Course;
  index: number;
}

function AnimatedProgressBar({ progress, color }: { progress: number; color: string }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayed(progress);
    }, 400);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className="mt-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Progress</span>
        <motion.span
          className="text-xs font-semibold"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {progress}%
        </motion.span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--bg-void)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
          initial={{ width: '0%' }}
          animate={{ width: `${displayed}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        />
      </div>
    </div>
  );
}

export function CourseCard({ course, index }: CourseCardProps) {
  const Icon = iconMap[course.icon_name] ?? BookOpen;
  const meshClass = meshClasses[index % meshClasses.length];
  const cardColor = course.color ?? 'var(--accent-primary)';

  return (
    <motion.article
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl p-5 flex flex-col gap-3 cursor-pointer h-full min-h-[180px] noise-bg ${meshClass}`}
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Hover glow border */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${cardColor}33 0%, transparent 70%)`,
          border: `1px solid ${cardColor}44`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative z-10"
        style={{ backgroundColor: `${cardColor}22`, border: `1px solid ${cardColor}44` }}
      >
        <Icon size={18} style={{ color: cardColor }} />
      </div>

      {/* Content */}
      <div className="flex-1 relative z-10">
        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
          {course.instructor ?? 'Instructor'}
        </p>
        <h3
          className="font-semibold text-sm leading-snug"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          {course.title}
        </h3>
      </div>

      {/* Animated progress bar */}
      <div className="relative z-10">
        <AnimatedProgressBar progress={course.progress} color={cardColor} />
      </div>
    </motion.article>
  );
}

// Fallback cards if Supabase fails
export const FALLBACK_COURSES: Course[] = [
  { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Code2', instructor: 'Sarah Chen', color: '#6366f1', created_at: '' },
  { id: '2', title: 'System Design Fundamentals', progress: 45, icon_name: 'Database', instructor: 'Raj Patel', color: '#8b5cf6', created_at: '' },
  { id: '3', title: 'TypeScript Deep Dive', progress: 90, icon_name: 'FileCode', instructor: 'Emma Wilson', color: '#06b6d4', created_at: '' },
  { id: '4', title: 'Next.js & Full Stack', progress: 30, icon_name: 'Globe', instructor: 'Alex Kim', color: '#f59e0b', created_at: '' },
];
