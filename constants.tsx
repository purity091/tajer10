
import React from 'react';
import { AppTheme } from './types';

export const THEMES: AppTheme[] = [
  { id: 'investor-navy', name: 'كحلي المستثمر', primary: '#0f172a', secondary: '#0ea5e9', text: '#334155', background: '#ffffff' },
  { id: 'chinese-red', name: 'الأحمر الصيني', primary: '#dc2626', secondary: '#facc15', text: '#450a0a', background: '#fffcfc' },
  { id: 'analysis-fuchsia', name: 'فوشيا التحليل', primary: '#db2777', secondary: '#6366f1', text: '#1e1b4b', background: '#fffbff' },
  { id: 'innovation-cyan', name: 'سيان الابتكار', primary: '#0891b2', secondary: '#1e293b', text: '#164e63', background: '#f0f9ff' },
  { id: 'growth-lime', name: 'لايم النمو', primary: '#84cc16', secondary: '#3b82f6', text: '#1a2e05', background: '#f7fee7' },
  { id: 'action-orange', name: 'برتقالي الحركة', primary: '#f97316', secondary: '#fbbf24', text: '#431407', background: '#fff7ed' },
  { id: 'deep-purple', name: 'بنفسجي العمق', primary: '#7c3aed', secondary: '#3b82f6', text: '#1e1b4b', background: '#f5f3ff' },
  { id: 'dark-mode', name: 'الوضع الداكن', primary: '#000000', secondary: '#2dd4bf', text: '#e2e8f0', background: '#111827' }
];

export const ICONS = {
  health: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  economy: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  ),
  social: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  growth: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  competition: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17M14 14.66V17M18 2h-12v11a6 6 0 0012 0V2z" />
    </svg>
  ),
  job: (className: string) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
    </svg>
  ),
};

export const INITIAL_SLIDE: any = {
  id: '1',
  mainTitle: 'مشروع نظام الرياضة',
  subTitle: 'نحو تنمية شاملة في القطاع الرياضي',
  sectionTitle: 'يُسهم في:',
  backgroundImage: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1000',
  theme: THEMES[0],
  items: [
    { id: 'it1', title: 'اقتصادياً', category: 'economically', iconType: 'economy', points: ['تحفيز الاستثمار في قطاع الرياضة', 'رفع مساهمة القطاع الخاص'] },
    { id: 'it2', title: 'صحياً', category: 'healthily', iconType: 'health', points: ['تشجيع ممارسة الرياضة', 'الارتقاء بالصحة العامة'] },
    { id: 'it3', title: 'تنافسياً', category: 'competitively', iconType: 'competition', points: ['تعزيز حضور منتخبات المملكة', 'رفع تنافسية المنافسات'] },
    { id: 'it4', title: 'وظيفياً', category: 'job-wise', iconType: 'job', points: ['زيادة الفرص الوظيفية', 'تأهيل الكوادر البشرية'] },
  ]
};
