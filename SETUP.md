# Project Setup Documentation

## Initialization Completed ✓

This document outlines the complete setup and architecture for the Secure Her project.

### What Was Set Up

#### 1. **Core Project Structure**
- React 18 with Vite as the build tool
- TailwindCSS for utility-first styling
- React Router ready for implementation
- Component-based architecture with clear separation of concerns

#### 2. **Folder Organization**
```
src/
├── components/
│   ├── common/      → Reusable UI components (buttons, inputs, cards, etc.)
│   ├── layout/      → Layout wrappers (AppLayout, etc.)
│   └── sections/    → Feature-specific sections
├── pages/           → Full page components
├── lib/             → Utilities & constants (design tokens, helpers)
├── styles/          → Global CSS and TailwindCSS setup
├── App.jsx          → Root component
└── main.jsx         → Vite entry point

assets/              → Static assets (logo.png already present)
```

#### 3. **Design System (Centralized)**
Location: `src/lib/designTokens.js`

**Colors:**
- Primary: `#147E7B` (Teal)
- Accent: `#FF7761` (Coral)
- Background: `#FBFCFD` (Off-white)
- Text shades (primary, secondary, tertiary)
- Border colors

**Typography:**
- Font: Inter (system-ui fallback)
- Sizes: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
- Weights: normal (400), medium (500), semibold (600), bold (700)

**Spacing Scale:**
- xs (0.5rem), sm (0.75rem), md (1rem), lg (1.5rem), xl (2rem), 2xl (2.5rem), 3xl (3rem), 4xl (4rem)

**Shadows:**
- xs, sm, md, lg (progressive shadow depths)

#### 4. **Global Layout**
Component: `src/components/layout/AppLayout.jsx`

Structure:
- Header (sticky, bordered)
- Main content area (flex-grow for full height)
- Footer (bordered)

Usage: Wrap all pages with `<AppLayout>` for consistent structure.

#### 5. **Global Styles**
File: `src/styles/index.css`

Includes:
- TailwindCSS layers (base, components, utilities)
- Reset and base element styling
- Custom component classes (section-spacing, container-base, focus-ring)
- Consistent typography hierarchy

#### 6. **Development Setup**
**Commands:**
- `npm install` → Install dependencies
- `npm run dev` → Start development server (http://localhost:5173)
- `npm run build` → Create production build
- `npm run preview` → Preview production build

**Configuration Files:**
- `vite.config.js` → Vite configuration
- `tailwind.config.js` → TailwindCSS design system
- `postcss.config.js` → PostCSS with Tailwind and Autoprefixer
- `package.json` → Dependencies and scripts

### Key Design Principles

✓ **Minimal & Structured** - Clean layouts with intentional spacing
✓ **Component-Based** - Isolated, reusable modules
✓ **Responsive** - Mobile-first design approach
✓ **Consistency** - Centralized design tokens
✓ **Accessibility** - Focus rings and semantic HTML

### What's Ready

- ✅ Complete folder structure
- ✅ Design system baseline
- ✅ Global layout wrapper (AppLayout)
- ✅ TailwindCSS configuration
- ✅ Global styles with typography hierarchy
- ✅ Development environment setup
- ✅ Logo asset integrated

### Next Steps (Waiting for User Instruction)

1. Build homepage layout
2. Create common components (buttons, cards, inputs)
3. Develop interactive scenarios
4. Build course/learning sections
5. Implement routing
6. Add state management if needed

### Important Notes

- **Logo:** Located at `assets/logo.png` - do not replace
- **Colors:** Use TailwindCSS class names (e.g., `text-primary`, `bg-accent`)
- **Components:** Each component in its own file under appropriate folder
- **Exports:** Always export from `index.js` files for cleaner imports
- **Styling:** Use TailwindCSS utilities + custom classes from `styles/index.css`

---

Ready for next phase: Homepage and component development.
