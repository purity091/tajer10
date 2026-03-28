import React from 'react';
import { SlideData } from '../types';
import { ICONS } from '../constants';

interface SlidePreviewProps {
  data: SlideData;
  scale?: number;
  customCss?: string;
}

const SlidePreview: React.FC<SlidePreviewProps> = ({ data, scale = 1, customCss = '' }) => {
  const { theme } = data;

  const hexToRgba = (hex: string, opacity: number) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex.substring(1, 3), 16);
      g = parseInt(hex.substring(3, 5), 16);
      b = parseInt(hex.substring(5, 7), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  // Color tags for different categories (Al-Tajer Digital palette)
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      health: '#10b981',      // Emerald green
      economy: '#2563EB',     // Electric blue
      social: '#8b5cf6',      // Soft purple
      growth: '#f59e0b',      // Amber
      competition: '#ef4444', // Red
      job: '#06b6d4'          // Cyan
    };
    return colors[category] || theme.primary;
  };

  return (
    <div
      id="slide-container"
      className="poster-root"
      style={{
        width: `${540 * scale}px`,
        height: `${960 * scale}px`,
        transformOrigin: 'top center',
        backgroundColor: theme.background,
        '--primary': theme.primary,
        '--secondary': theme.secondary,
        '--text': theme.text,
        '--bg': theme.background,
      } as React.CSSProperties}
    >
      <style>{`#slide-container.poster-root { ${customCss} }`}</style>
      {/* Header Section */}
      <div className="poster__header">
        <img
          src={data.backgroundImage}
          className="poster__bg-image"
          alt="background"
        />
        <div className="poster__overlay"></div>
        <div className="poster__header-glow"></div>

        {data.logo && (
          <div className="poster__logo">
            <img
              src={data.logo}
              className="poster__logo-image"
              alt="logo"
            />
          </div>
        )}

        <div className="poster__content-wrapper">
          <h1 className="poster__headline">
            {data.mainTitle}
          </h1>
          <div className="poster__divider"></div>
          <p className="poster__subtitle">
            {data.subTitle}
          </p>
        </div>

        {/* Wave divider at bottom of header */}
        <div className="poster__wave-divider">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path 
              d="M0,64 C288,120 576,0 864,64 C1152,128 1440,64 1440,64 L1440,120 L0,120 Z" 
              fill={theme.background}
            />
          </svg>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="poster__content">
        {data.sectionTitle && (
          <div className="poster__section-header">
            <span className="poster__section-badge" style={{ 
              backgroundColor: hexToRgba(theme.primary, 0.1),
              color: theme.primary,
              borderColor: hexToRgba(theme.primary, 0.2)
            }}>
              {data.sectionTitle}
            </span>
          </div>
        )}

        <div className="poster__items-grid">
          {data.items.slice(0, 6).map((item, idx) => {
            const itemColor = getCategoryColor(item.category);
            return (
              <div key={item.id || idx} className="poster__item">
                <div className="poster__item-header">
                  <span className="poster__item-tag" style={{
                    backgroundColor: hexToRgba(itemColor, 0.08),
                    color: itemColor,
                    borderColor: hexToRgba(itemColor, 0.2)
                  }}>
                    <span className="poster__item-icon" style={{
                      backgroundColor: itemColor,
                      color: 'white'
                    }}>
                      {ICONS[item.iconType as keyof typeof ICONS]?.("w-4 h-4")}
                    </span>
                    {item.title}
                  </span>
                </div>

                <div
                  className="poster__item-card"
                  style={{
                    backgroundColor: theme.background === '#ffffff' ? '#ffffff' : hexToRgba(theme.background, 0.5),
                    borderColor: hexToRgba(theme.primary, 0.08),
                    // If background is white, use a subtle shadow
                    boxShadow: theme.background === '#ffffff' ? '0 4px 20px rgba(0, 0, 0, 0.04)' : 'none'
                  }}
                >
                  <ul className="poster__item-list">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="poster__item-point">
                        <span className="poster__point-bullet" style={{ color: itemColor }}>●</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Bar */}
      <div
        className="poster__footer-bar"
        style={{
          background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
        }}
      >
        <div className="poster__footer-bar__content">
          <span className="poster__footer-bar__text poster__footer-bar__text--right">
            منصة التاجر
          </span>
          <span className="poster__footer-bar__divider"></span>
          <span className="poster__footer-bar__text poster__footer-bar__text--left">
            dtajer.com
          </span>
        </div>
      </div>
    </div>
  );
};

export default SlidePreview;
