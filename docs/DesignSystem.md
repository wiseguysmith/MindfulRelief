# 🎨 Design System

## Visual Identity

MindfulRelief embodies warmth, resilience, and clarity — inspired by Caribbean culture and spiritual minimalism.

### Primary Symbol

❤️ **Heart with a bandaid** — Represents healing, care, and mindful relief

### Color Palette

#### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Coral** | `#F87171` | Primary actions, warmth, urgency |
| **Coral Light** | `#FCA5A5` | Hover states, subtle accents |
| **Coral Dark** | `#EF4444` | Active/pressed states |

| Color | Hex | Usage |
|-------|-----|-------|
| **Palm Green** | `#10B981` | Success, growth, positive actions |
| **Palm Green Light** | `#34D399` | Secondary buttons, badges |
| **Palm Green Dark** | `#059669` | Dark mode, emphasis |

| Color | Hex | Usage |
|-------|-----|-------|
| **Pacific Blue** | `#0EA5E9` | Links, secondary actions, trust |
| **Pacific Blue Light** | `#38BDF8` | Hover states, backgrounds |
| **Pacific Blue Dark** | `#0284C7` | Active links, depth |

#### Neutral Colors

- **Slate Gray Scale**: For text, borders, backgrounds
- **White**: Card backgrounds, clean spaces
- **Gradients**: Subtle gradients from blue-50 to slate-50

### Typography

**Primary Font**: Inter (Google Fonts)
- Clean, modern, readable
- Excellent for digital interfaces
- Supports multiple weights (400, 500, 600, 700)

### Iconography

- **Emoji-first approach**: ✅ 🧘 ❤️ 🌍 🛡️
- **Cultural symbols**: Island outlines (Jamaica, Haiti, Cuba) as subtle patterns
- **Flag color accents**: Incorporate Caribbean flag colors in gradients

### Layout Principles

1. **Zen Layout**: Plenty of white space, breathing room
2. **Mobile-first**: Responsive grid system
3. **Clear hierarchy**: Visual weight guides user attention
4. **Accessibility**: WCAG AA compliance minimum

### Component Styling

#### Buttons

```css
.btn-primary {
  background: #F87171;
  color: white;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  transition: all 0.2s;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.btn-primary:hover {
  background: #EF4444;
  box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
}
```

#### Cards

```css
.card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}
```

#### Input Fields

```css
.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  transition: all 0.2s;
}

.input-field:focus {
  outline: none;
  border-color: #0EA5E9;
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
}
```

### Spacing Scale

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px

### Border Radius

- **Small**: 4px (badges, small elements)
- **Medium**: 8px (buttons, inputs)
- **Large**: 16px (cards, containers)
- **XL**: 24px (hero sections)

### Shadows

- **sm**: `0 1px 2px rgba(0,0,0,0.05)`
- **md**: `0 4px 6px rgba(0,0,0,0.1)`
- **lg**: `0 10px 15px rgba(0,0,0,0.1)`
- **xl**: `0 20px 25px rgba(0,0,0,0.1)`

### Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Usage Guidelines

1. **Coral** for primary CTAs (donate, submit)
2. **Palm Green** for success states, confirmations
3. **Pacific Blue** for links, secondary actions
4. **Neutral grays** for text hierarchy
5. **Gradients** for backgrounds, subtle depth

### Accessibility

- **Contrast Ratios**: All text meets WCAG AA (4.5:1 minimum)
- **Focus States**: Clear, visible focus indicators
- **Touch Targets**: Minimum 44x44px on mobile
- **Screen Reader**: Semantic HTML, ARIA labels where needed

### Design Tokens (Tailwind Config)

```js
colors: {
  coral: '#F87171',
  'palm-green': '#10B981',
  'pacific-blue': '#0EA5E9',
}
```

### Inspiration

- **Cultural Heritage**: Caribbean flag colors, island shapes
- **Minimalism**: Clean lines, purposeful whitespace
- **Spirituality**: Mindful, calming, intentional
- **Modern Web3**: Trustworthy, transparent, accessible

