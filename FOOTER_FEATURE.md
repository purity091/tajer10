# Footer Feature Documentation

## 📋 Overview

A 5px height footer bar has been added to the bottom of the slide design with balanced text on both sides.

## ✨ Features

### Text Placement
- **Right Side (RTL)**: "منصة المستثمر" (Arabic text)
- **Left Side (LTR)**: "al_investor.com" (English text)
- **Divider**: Vertical line separator between the two texts

### Design Specifications
- **Height**: 5px
- **Background Color**: Primary theme color
- **Text Color**: White with text shadow for better visibility
- **Font Size**: 0.625rem (10px)
- **Font Weight**: 700 (Bold)
- **Letter Spacing**: 0.05em
- **Text Shadow**: 0 1px 3px rgba(0,0,0,0.3) for better legibility

### Visual Balance
- Proper padding on both sides (2rem)
- Centered vertical alignment
- Divider line (1px width, 12px height) with 50% opacity
- Consistent spacing between elements
- Z-index: 200 to ensure footer is always on top

### Slide Dimensions
- **Width**: 540px (scaled)
- **Height**: 965px (scaled) - Increased from 960px to accommodate footer
- **Content Height**: calc(58% - 15px) to prevent overlap with footer

## 🎨 CSS Classes

```css
.poster__footer-bar           /* Main footer container (5px height) */
.poster__footer-bar__content  /* Content wrapper */
.poster__footer-bar__text     /* Base text style */
.poster__footer-bar__text--right  /* Right side (Arabic) */
.poster__footer-bar__text--left   /* Left side (English) */
.poster__footer-bar__divider  /* Vertical divider line */
```

## 🔧 Component Structure

```tsx
<div className="poster__footer-bar" style={{ backgroundColor: theme.primary }}>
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
```

## 📐 Layout

```
┌─────────────────────────────────────────────────────────┐
│  [Content Above]                                        │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ 5px Footer Bar (Primary Color)                          │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ منصة المستثمر  │  al_investor.com                  │ │
│ │ (Right/RTL)     │  (Left/LTR)                       │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Customization

### Change Footer Height
```css
.poster__footer-bar {
  height: 8px; /* Change from 5px */
}
```

### Change Text Style
```css
.poster__footer-bar__text {
  font-size: 0.75rem; /* Larger text */
  font-weight: 900;   /* Bolder */
}
```

### Change Divider Style
```css
.poster__footer-bar__divider {
  height: 20px; /* Taller divider */
  background-color: rgba(255, 255, 255, 0.8); /* More opaque */
}
```

## 🌐 Theme Integration

The footer automatically uses the theme's primary color:
- Emerald theme → Green footer
- Navy theme → Dark blue footer
- Red theme → Red footer
- etc.

## ✅ Accessibility

- High contrast (white text on colored background)
- Legible font size
- Clear visual separation
- Proper RTL/LTR text direction

---

**Feature implemented successfully! 🎉**
