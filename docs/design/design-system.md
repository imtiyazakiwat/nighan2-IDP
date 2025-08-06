# Design System Specification

This document outlines the complete design system for DevPortal Pro, based on the specifications defined in `plan/ai-config.json`.

## 🎨 Color Palette

### Primary Colors

| Color | Hex Code | Usage | Accessibility |
|-------|----------|-------|---------------|
| Brand Blue | `#2563EB` | Primary actions, links, focus states | AA compliant |
| Brand Purple | `#7C3AED` | Secondary actions, highlights, accents | AA compliant |

### Semantic Colors

| Color | Hex Code | Usage |
|-------|----------|-------|
| Success | `#059669` | Success messages, confirmations, completed states |
| Warning | `#D97706` | Warning messages, caution states, pending actions |
| Error | `#DC2626` | Error messages, validation errors, critical alerts |
| Info | `#0891B2` | Informational messages, tips, neutral notifications |

### Neutral Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| White | `#FFFFFF` | Backgrounds, cards, light surfaces |
| Gray 50 | `#F9FAFB` | Very light backgrounds, borders |
| Gray 100 | `#F3F4F6` | Light backgrounds, hover states |
| Gray 200 | `#E5E7EB` | Borders, dividers, subtle backgrounds |
| Gray 300 | `#D1D5DB` | Medium borders, disabled states |
| Gray 400 | `#9CA3AF` | Muted text, subtle indicators |
| Gray 500 | `#6B7280` | Secondary text, neutral elements |
| Gray 600 | `#374151` | Primary text, important elements |
| Gray 700 | `#1F2937` | Strong text, headings |
| Gray 800 | `#111827` | Dark text, high contrast |
| Black | `#000000` | Text, icons, high contrast elements |

## 🔤 Typography

### Font Families

#### Primary Font: Inter
- **Source**: Google Fonts
- **Fallback**: `system-ui, -apple-system, sans-serif`
- **Usage**: Body text, headings, UI elements
- **Weights**: 400, 500, 600, 700

#### Monospace Font: JetBrains Mono
- **Source**: Google Fonts
- **Fallback**: `Consolas, Monaco, monospace`
- **Usage**: Code blocks, technical content, API responses
- **Weights**: 400, 500, 700

### Typography Scale

| Size | CSS Value | Usage |
|------|-----------|-------|
| xs | `0.75rem` | Small labels, metadata |
| sm | `0.875rem` | Body text, captions |
| base | `1rem` | Standard body text |
| lg | `1.125rem` | Subheadings, large text |
| xl | `1.25rem` | Section headings |
| 2xl | `1.5rem` | Card titles, important headings |
| 3xl | `1.875rem` | Page titles, main headings |
| 4xl | `2.25rem` | Hero headings, large titles |
| 5xl | `3rem` | Display headings, branding |

### Line Heights

| Type | Value | Usage |
|------|-------|-------|
| Tight | `1.25` | Dense text, tables |
| Normal | `1.5` | Standard body text |
| Relaxed | `1.75` | Long-form content, readability |

## 📐 Spacing System

### Base Unit
- **Base Unit**: `0.25rem` (4px)

### Spacing Scale

| Size | CSS Value | Usage |
|------|-----------|-------|
| 0 | `0` | No spacing |
| 1 | `0.25rem` | Tiny gaps, padding |
| 2 | `0.5rem` | Small gaps, icon spacing |
| 3 | `0.75rem` | Component padding |
| 4 | `1rem` | Standard padding |
| 5 | `1.25rem` | Medium padding |
| 6 | `1.5rem` | Large padding |
| 8 | `2rem` | Section spacing |
| 10 | `2.5rem` | Large sections |
| 12 | `3rem` | Page sections |
| 16 | `4rem` | Major sections |
| 20 | `5rem` | Full-page spacing |
| 24 | `6rem` | Hero sections |

## 🎯 Component Specifications

### Buttons

#### Variants
- **Primary**: Main actions, brand blue background
- **Secondary**: Secondary actions, white background with brand blue border
- **Outline**: Tertiary actions, transparent background with border
- **Ghost**: Subtle actions, transparent background with text
- **Danger**: Destructive actions, red background

#### Sizes
- **sm**: 32px height, compact padding
- **md**: 40px height, standard padding (default)
- **lg**: 48px height, generous padding

#### States
- **Default**: Normal appearance
- **Hover**: Enhanced visual feedback
- **Active**: Pressed/clicked state
- **Disabled**: Grayed out, non-interactive
- **Loading**: Spinner with text

#### Requirements
- Minimum 44px touch target for accessibility
- Clear focus indicators for keyboard navigation
- Loading states with spinners for async actions
- Consistent padding and typography across variants

### Forms

#### Input Types
- **Text**: Standard text input
- **Email**: Email validation input
- **Password**: Password input with show/hide
- **Number**: Numeric input with controls
- **Textarea**: Multi-line text input
- **Select**: Dropdown selection
- **Checkbox**: Multiple selection
- **Radio**: Single selection

#### Validation
- **Required**: Field must have a value
- **Email**: Valid email format
- **minLength**: Minimum character count
- **maxLength**: Maximum character count
- **pattern**: Regex pattern matching

#### States
- **Default**: Normal input state
- **Focus**: Highlighted with border/outline
- **Error**: Red border and error message
- **Disabled**: Grayed out, non-interactive
- **Success**: Green border and checkmark

#### Requirements
- Clear error messages with icons
- Proper labeling for screen readers
- Real-time validation feedback
- Consistent styling across all input types

### Navigation

#### Types
- **Primary Nav**: Main navigation menu
- **Breadcrumbs**: Page location hierarchy
- **Pagination**: Data set navigation
- **Tabs**: Section switching within pages

#### Requirements
- Follow Backstage navigation patterns
- Support keyboard navigation
- Clear active and hover states
- Responsive behavior on mobile devices

## 🎬 Animation Guidelines

### Timing Functions

#### Easing Curves
- **ease_in**: `cubic-bezier(0.4, 0, 1, 1)` - Slow start, fast end
- **ease_out**: `cubic-bezier(0, 0, 0.2, 1)` - Fast start, slow end
- **ease_in_out**: `cubic-bezier(0.4, 0, 0.2, 1)` - Slow start, slow end
- **spring**: `cubic-bezier(0.175, 0.885, 0.32, 1.275)` - Bouncy effect

#### Durations
- **fast**: `150ms` - Quick transitions
- **normal**: `300ms` - Standard transitions
- **slow**: `500ms` - Deliberate transitions
- **extra_slow**: `750ms` - Emphasized transitions

### Animation Types

#### Micro Interactions
- **Button Hover**: Subtle scale or color change (150ms, ease_out)
- **Form Validation**: Gentle shake for errors (300ms, ease_in_out)
- **Loading Spinner**: Smooth rotation (1000ms, linear)
- **Tooltip Fade**: Fade in/out effects (200ms, ease_out)

#### Page Transitions
- **Slide In**: New pages slide from right (300ms, ease_out)
- **Modal Fade**: Fade in with backdrop (250ms, ease_out)

#### Data Visualization
- **Chart Reveal**: Progressive chart animation (750ms, ease_out)
- **Counter Animation**: Number counting effect (500ms, ease_out)

### Implementation Rules
- Use CSS transforms over layout properties
- Support `prefers-reduced-motion` media query
- Keep animations under 500ms for performance
- Use RequestAnimationFrame for JavaScript animations
- Implement proper cleanup for component unmounting
- Test animations on low-end devices
- Provide option to disable animations
- Use hardware acceleration sparingly

## ♿ Accessibility Requirements

### Color Contrast
- All text must meet WCAG AA contrast ratios
- Interactive elements must have minimum 3:1 contrast
- Focus indicators must be clearly visible

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Tab order must be logical and predictable
- Focus indicators must be visible

### Screen Reader Support
- All images must have alt text
- Form elements must have proper labels
- ARIA attributes must be used where appropriate

### Responsive Design
- Layout must work on all screen sizes
- Touch targets must be at least 44px × 44px
- Text must be readable without zooming

## 🔧 Implementation Notes

### CSS Custom Properties
```css
:root {
  /* Colors */
  --color-brand-blue: #2563EB;
  --color-brand-purple: #7C3AED;
  --color-success: #059669;
  --color-warning: #D97706;
  --color-error: #DC2626;
  --color-info: #0891B2;
  
  /* Typography */
  --font-family-primary: 'Inter', system-ui, -apple-system, sans-serif;
  --font-family-mono: 'JetBrains Mono', Consolas, Monaco, monospace;
  
  /* Spacing */
  --spacing-unit: 0.25rem;
}
```

### Design Tokens
- Use CSS custom properties for theming
- Implement responsive design with mobile-first approach
- Follow atomic design principles for component creation
- Maintain consistency across all components

### Performance Considerations
- Optimize font loading with `font-display: swap`
- Use CSS containment for component isolation
- Implement lazy loading for images and components
- Minimize reflows and repaints