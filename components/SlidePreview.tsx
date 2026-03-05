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

  return (
    <div
      id="slide-container"
      className="poster-root"
      style={{
        width: `${540 * scale}px`,
        height: `${960 * scale}px`,
        transformOrigin: 'top center',
        fontFamily: "'IBM Plex Sans Arabic', sans-serif",
        backgroundColor: theme.background,
        '--primary': theme.primary,
        '--secondary': theme.secondary,
        '--text': theme.text,
        '--bg': theme.background,
      } as React.CSSProperties}
    >
      <style>
        {`
          #slide-container.poster-root { ${customCss} }
          .poster__headline {
            font-size: 42px !important;
            line-height: 1.2 !important;
            font-weight: 900 !important;
            color: #fff;
            text-shadow: 0 4px 12px rgba(0,0,0,0.3);
            letter-spacing: 0 !important;
          }
          .poster__point-bullet { color: var(--secondary) !important; }
          .poster__item-tag {
            background-color: ${hexToRgba(theme.primary, 0.1)};
            color: var(--primary) !important;
            border-color: ${hexToRgba(theme.primary, 0.2)};
            letter-spacing: 0 !important;
          }
          .poster__item-icon-bg { background-color: var(--primary) !important; }
          .pattern-bg {
            background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0);
            background-size: 20px 20px;
          }
          * { font-feature-settings: "kern" 1, "liga" 1; }
        `}
      </style>

      {/* Header Section */}
      <div className="poster__header">
        <img
          src={data.backgroundImage}
          className="poster__bg-image"
          alt="background"
        />
        <div
          className="poster__overlay pattern-bg"
          style={{ background: `linear-gradient(135deg, ${theme.primary} 0%, #000 140%)` }}
        ></div>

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
          <p className="poster__subtitle" style={{ color: theme.secondary }}>
            {data.subTitle}
          </p>
        </div>

        <div
          className="poster__shape-divider"
          style={{
            clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 85% 60%, 50% 100%, 15% 60%, 0 0)',
            backgroundColor: theme.background
          }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="poster__content" style={{ color: theme.text }}>
        <div className="text-center mb-12">
          <span className="poster__section-title" style={{ borderColor: theme.primary, color: theme.primary }}>
            {data.sectionTitle}
          </span>
        </div>

        <div className="poster__items-grid">
          {data.items.slice(0, 4).map((item, idx) => (
            <div key={item.id || idx} className="poster__item">
              <div className="poster__item-header">
                <span className="poster__item-tag">
                  {item.title}
                  <span className="poster__item-icon poster__item-icon-bg">
                    {ICONS[item.iconType as keyof typeof ICONS]?.("w-4 h-4")}
                  </span>
                </span>
              </div>

              <div
                className="poster__item-card"
                style={{
                  backgroundColor: theme.background === '#ffffff' ? '#ffffff' : theme.background,
                  borderColor: hexToRgba(theme.primary, 0.1)
                }}
              >
                <ul className="poster__item-list">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="poster__item-point">
                      <span className="poster__point-bullet">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer - Fixed at bottom inside the slide */}
      <div
        className="poster__footer-bar"
        style={{
          backgroundColor: theme.primary,
          flexShrink: 0,
        }}
      >
        <div className="poster__footer-bar__content">
          <span className="poster__footer-bar__text poster__footer-bar__text--right">
            منصة المستثمر
          </span>
          <span className="poster__footer-bar__divider"></span>
          <span className="poster__footer-bar__text poster__footer-bar__text--left">
            al_investor.com
          </span>
        </div>
      </div>
    </div>
  );
};

export default SlidePreview;
