import React from 'react';
import { AppTheme } from './types';

export const THEMES: AppTheme[] = [
  { 
    id: 'altajer-electric', 
    name: 'أزرق التاجر', 
    primary: '#2563EB',     // Electric Blue
    secondary: '#3b82f6',   // Lighter Blue
    text: '#0F172A',        // Charcoal Black
    background: '#FFFFFF'   // White
  },
  { 
    id: 'mint-fresh', 
    name: 'النعناع المنعش', 
    primary: '#10b981',     // Emerald/Mint Green
    secondary: '#34d399',   // Light Mint
    text: '#0F172A',
    background: '#F8FAFC'   // Light Gray
  },
  { 
    id: 'soft-purple', 
    name: 'البنفسجي الناعم', 
    primary: '#8b5cf6',     // Soft Purple
    secondary: '#a78bfa',   // Light Purple
    text: '#1e1b4b',
    background: '#faf5ff'
  },
  { 
    id: 'ocean-cyan', 
    name: 'سيان المحيط', 
    primary: '#06b6d4',     // Cyan
    secondary: '#22d3ee',   // Light Cyan
    text: '#164e63',
    background: '#f0f9ff'
  },
  { 
    id: 'warm-amber', 
    name: 'العنبر الدافئ', 
    primary: '#f59e0b',     // Amber/Orange
    secondary: '#fbbf24',   // Light Amber
    text: '#431407',
    background: '#fffbeb'
  },
  { 
    id: 'rose-pink', 
    name: 'الوردي الزهري', 
    primary: '#ec4899',     // Rose Pink
    secondary: '#f472b6',   // Light Pink
    text: '#500724',
    background: '#fdf2f8'
  },
  { 
    id: 'slate-professional', 
    name: 'الرصاصي الاحترافي', 
    primary: '#475569',     // Slate Gray
    secondary: '#64748b',   // Light Slate
    text: '#0F172A',
    background: '#F8FAFC'
  },
  { 
    id: 'dark-elegant', 
    name: 'الداكن الأنيق', 
    primary: '#000000',     // Pure Black
    secondary: '#2dd4bf',   // Teal accent
    text: '#e2e8f0',
    background: '#111827'   // Dark charcoal
  }
];

export const ICONS = {
  health: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  economy: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 17V7" />
      <path d="M9.5 9.5 12 7l2.5 2.5" />
      <path d="M9.5 14.5 12 17l2.5-2.5" />
    </svg>
  ),
  social: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  growth: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  competition: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  job: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
};

export const INITIAL_SLIDE: any = {
  id: '1',
  mainTitle: 'منصة التاجر الرقمية',
  subTitle: 'نحو مستقبل رقمي متكامل للأعمال',
  sectionTitle: 'الحلول الرقمية المتكاملة',
  backgroundImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000',
  theme: THEMES[0],
  items: [
    { id: 'it1', title: 'حلول تقنية', category: 'economy', iconType: 'economy', points: ['تطوير أنظمة رقمية متكاملة', 'تحول رقمي شامل'] },
    { id: 'it2', title: 'استشارات مهنية', category: 'job', iconType: 'job', points: ['تأهيل الكوادر البشرية', 'تطوير المهارات الرقمية'] },
    { id: 'it3', title: 'نمو مستدام', category: 'growth', iconType: 'growth', points: ['زيادة الإنتاجية', 'تحسين الكفاءة التشغيلية'] },
    { id: 'it4', title: 'تنافسية عالية', category: 'competition', iconType: 'competition', points: ['تعزيز الحضور الرقمي', 'ريادة السوق المحلي'] },
  ]
};
