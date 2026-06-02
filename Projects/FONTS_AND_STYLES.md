# Fonts & Styles Documentation

## ✅ UPDATE: Unified Font System Applied

**All components now use a consistent, unified font system based on Service.jsx best practices.**

- **Primary Font Stack**: Inter, Syne, sans-serif
- **Applied To**: All framework components + Contact.jsx
- **Excluded**: Hero.jsx (maintains original styling)
- **Benefits**: Consistent typography, improved performance, better maintainability

---

## Overview
This document outlines all the fonts and typography styles used across the SESSTECH project's framework and pages components.

---

## 🎨 Font Stack Summary

| Font Name | Type | Source | Weight(s) | Usage | Status |
|-----------|------|--------|-----------|-------|--------|
| **Inter** | Sans-serif | Google Fonts | 400, 700, 900 | Primary font across all components | ✅ Unified |
| **Syne** | Sans-serif | Google Fonts | 700, 800 | Headings & emphasis text | ✅ Unified |
| **DM Mono** | Monospace | Google Fonts | 400, 500 | Workflow code blocks | ✅ Unified |
| **DM Sans** | Sans-serif | Inline | Default | Service card labels | ✅ Unified |
| **Monospace** | Generic | Inline | Default | SVG text elements (Service component) | ✅ Unified |
| ~~Archivo~~ | ~~Sans-serif~~ | ~~Google Fonts~~ | ~~400, 700, 900~~ | ~~Replaced~~ | ❌ Deprecated |
| ~~Segoe UI~~ | ~~Sans-serif~~ | ~~System~~ | ~~Default~~ | ~~Replaced~~ | ❌ Deprecated |

---

## 📋 Detailed Font Usage by File

### 1. **About.jsx** (`src/framework/About.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Google Fonts Link**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&display=swap`
- **Font Weights Used**: Inter (400, 700, 900), Syne (700, 800)
- **Usage**: Hero section title "What Do You Need Today?" and typing animation text
- **Implementation**: Imported via `<link>` tag in component

```jsx
style={{ fontFamily: "'Inter', 'Syne', sans-serif" }}
```

---

### 2. **Hero.jsx** (`src/framework/Hero.jsx`)
- **Primary Font**: `Inter` (sans-serif)
- **Fallback**: `Segoe UI`, system fonts
- **Font Weights Used**: Default
- **Usage**: Heading text, general typography
- **Implementation**: Inline style

```jsx
style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
```

---

### 3. **Footer.jsx** (`src/framework/Footer.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Font Weights Used**: 700 (semibold)
- **Usage**: Footer content, links, company information
- **Special Styling**:
  - Vertical text: "ESTABLISHED IN 2015" (writing-mode: vertical-rl)
  - Letter-spacing: 0.42em for vertical text
  - Text-transform: uppercase
- **Implementation**: Inline style

```jsx
fontFamily: "'Inter','Syne',sans-serif"
```

---

### 4. **Service.jsx** (`src/framework/Service.jsx`)
- **Primary Fonts**:
  - `Inter` (Badge component) - 900 weight
  - `Syne` (Card headings) - 700 weight
  - `DM Sans` (Labels) - Default weight
  - `monospace` (SVG text) - Default weight

- **Specific Usage**:

  **Badge Component**:
  ```jsx
  fontFamily: "Inter, sans-serif"
  fontWeight: 900
  fontSize: 14
  ```

  **Card Headings**:
  ```jsx
  fontFamily: "'Syne', sans-serif"
  fontWeight: 700
  fontSize: 13
  ```

  **DM Sans Labels**:
  ```jsx
  fontFamily: "'DM Sans'"
  fontSize: 9-11
  ```

  **SVG Monospace**:
  ```jsx
  fontFamily: "monospace"
  fontSize: 22
  fontWeight: 900
  ```

---

### 5. **Workflow.jsx** (`src/framework/Workflow.jsx`)
- **Primary Fonts**: `Syne`, `DM Mono`
- **Google Fonts Link**: `https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap`
- **Font Weights Used**:
  - Syne: 700, 800
  - DM Mono: 400, 500
- **Usage**:
  - `Syne`: Step titles and headings
  - `DM Mono`: Code/technical content display
- **CSS Classes Defined**:
  ```css
  .font-syne  { font-family: 'Syne', sans-serif; }
  .font-mono2 { font-family: 'DM Mono', monospace; }
  ```

---

### 6. **Languages.jsx** (`src/framework/Languages.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Font Weights Used**: semibold (600), bold (700)
- **Usage**: Technology/tool names in marquee, section headings
- **Special Styling**: Text-shadow: "0 2px 20px rgba(0,0,0,0.15)"
- **Implementation**: Inline style

```jsx
style={{ fontFamily: "'Inter', 'Syne', sans-serif" }}
```

---

### 7. **MarqueeBanner.jsx** (`src/framework/MarqueeBanner.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Google Fonts Link**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&display=swap`
- **Font Weights Used**: Inter (400, 700, 900), Syne (700, 800)
- **Usage**: Marquee scrolling text banner
- **Animation**: Custom marquee animation (18s linear infinite)
- **Implementation**: Imported via `<link>` tag and inline CSS

```jsx
fontFamily: "'Inter', 'Syne', sans-serif"
```

---

### 8. **Header.jsx** (`src/framework/Header.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Font Weights Used**: semibold (600), bold (700)
- **Usage**: Navigation links, phone number, general header text
- **Classes Used**: `font-semibold`, `text-sm`
- **Implementation**: Inline style added to phone link

```jsx
style={{ fontFamily: "'Inter', 'Syne', sans-serif" }}
```

---

### 9. **Contact.jsx** (`src/pages/Contact.jsx`) ✅ UPDATED
- **Primary Fonts**: `Inter`, `Syne` (sans-serif) - **UNIFIED**
- **Google Fonts Link**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&display=swap`
- **Font Weights Used**: Various via Inter and Syne utilities
- **Usage**: Form inputs, labels, status messages, headings
- **Special Styling**:
  - Focus states with cyan (#00D4FF) color
  - Border radius: 0.75rem (rounded-xl)
  - Placeholder opacity: slate-500
- **Implementation**: Inline style + Google Fonts link

---

### 10. **Home.jsx** (`src/pages/Home.jsx`)
- **No explicit fonts defined** (uses component defaults)
- **Composition**: Aggregate of all framework components

---

## 🔗 External Font Resources

### Google Fonts Used:
1. **Archivo**
   - URL: `https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&display=swap`
   - Used in: About.jsx, MarqueeBanner.jsx

2. **Syne + DM Mono** (Combined)
   - URL: `https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap`
   - Used in: Workflow.jsx

---

## 🎯 Typography Best Practices Applied

1. **Font Stacking**: Unified stack (Inter → Syne → sans-serif) across all components
2. **Performance**: Google Fonts loaded with `display=swap` for optimal performance
3. **Weight Variety**: Uses specific weights (400, 700, 800, 900) to minimize download size
4. **Consistency**: All components use same primary font family for brand cohesion
5. **Responsive**: Font sizes use `clamp()` for fluid scaling (Hero section example)
6. **Maintainability**: Single font system makes future updates easier

---

## 📐 Font Sizes & Weights Reference

### Headings
- **Section Headings**: `clamp(2rem, 5vw, 3.2rem)` - Inter 900 / Syne 800
- **Card Titles**: `clamp(1.4rem, 3.5vw, 2.2rem)` - Inter 900 / Syne 700
- **Sub-headings**: `13px` - Syne 700
- **Large Headings**: `4-6xl` - Inter 900

### Body Text
- **Regular**: `14px` - Inter 400
- **Semibold**: `14-16px` - Inter 700
- **Labels**: `9-11px` - DM Sans / Inter 700
- **Monospace**: `22px` - DM Mono 500

### Special Effects
- **Outline Effect**: `WebkitTextStroke: 2px rgba(255,255,255,0.85)` (Hero typing text)
- **Letter Spacing**: `0.08em` (typing text), `0.42em` (footer vertical text), `0.12em` (buttons)
- **Text Shadows**: Applied in Languages section for depth (0 2px 20px rgba(0,0,0,0.15))

---

## 🛠️ Implementation Notes

### Tailwind CSS Integration
- **index.css**: `@tailwind base; @tailwind components; @tailwind utilities;`
- **Config**: `tailwind.config.js` extends default theme (no custom fonts configured)
- **Utility Classes**: `font-semibold`, `text-sm`, `text-center` used throughout

### CSS/SCSS Features
- **CSS-in-JS**: Inline styles used extensively (React pattern)
- **@keyframes**: Custom animations for font/text effects
- **Gradient Text**: `WebkitTextStroke` for outline effect
- **Color Integration**: Fonts paired with gradients and transparency

---

## 📦 CSS Imports

### App.css
```css
@import "~slick-carousel/slick/slick.css";
@import "~slick-carousel/slick/slick-theme.css";
```

### index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 🚀 Font Loading Strategy

1. **Unified Primary Load**: Inter + Syne via `<link>` tags (non-blocking)
2. **Display Strategy**: `display=swap` ensures text visible during font load
3. **Fallback Chain**: Inter → Syne → sans-serif (guaranteed system font fallback)
4. **Special Components**: Workflow.jsx includes DM Mono for code blocks
5. **Performance**: All components load the same font files, reducing total requests and caching benefits

---

## 📝 Summary Table by Component

| Component | Primary Font | Weights | Load Type | File | Status |
|-----------|--------------|---------|-----------|------|--------|
| About | Inter/Syne | 400,700,800,900 | Google | `About.jsx` | ✅ Unified |
| Hero | Inter | 400,900 | System | `Hero.jsx` | ⏭️ Excluded |
| Footer | Inter/Syne | 700,800 | Google | `Footer.jsx` | ✅ Unified |
| Service | Inter/Syne/DM Sans | 700,900 | System/Inline | `Service.jsx` | ✅ Reference |
| Workflow | Syne/DM Mono | 400,500,700,800 | Google | `Workflow.jsx` | ✅ Unified |
| Languages | Inter/Syne | 600,700,800 | Google | `Languages.jsx` | ✅ Unified |
| MarqueeBanner | Inter/Syne | 400,700,800,900 | Google | `MarqueeBanner.jsx` | ✅ Unified |
| Header | Inter/Syne | 600,700 | Google | `Header.jsx` | ✅ Unified |
| Contact | Inter/Syne | 400,700,800,900 | Google | `Contact.jsx` | ✅ Unified |

---

## 🔄 Font Switching Guide

To change fonts globally:

1. **Change Inter** → Replace in all unified components (About.jsx, Footer.jsx, Languages.jsx, MarqueeBanner.jsx, Header.jsx, Contact.jsx)

---

## ⚠️ Performance Considerations

- **Unified Font System**: All components use Inter + Syne (2 fonts instead of multiple)
- **Font Files**: Estimated ~120KB for unified font set (reduced from ~150KB)
- **Optimization Benefits**:
  - Fewer font files to download
  - Better browser caching across components
  - Consistent font rendering
  - Easier font updates/changes
- **Browser Support**: Modern browsers cache Google Fonts efficiently
- **Future**: Consider preloading fonts via `<link rel=\"preload\">` if performance is critical

---

*Last Updated: June 2, 2026*
*Project: Sri Eswari Scientific Solution (SESSTECH)*
*Font System: Unified (Inter + Syne)*
