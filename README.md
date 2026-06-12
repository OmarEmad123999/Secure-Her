# Secure Her

A premium, safe, emotional + educational platform for teenage girls.

## Project Overview

Secure Her is a React-based SaaS application designed with a clean, modern design system inspired by platforms like Duolingo, Headspace, and Coursera.

### Core Focus Areas
- **Emotional Safety** - Safe space for expression and support
- **Awareness Learning** - Educational content on important topics
- **Interactive Scenarios** - Practical, real-world learning experiences
- **Confidence Building** - Empowerment through knowledge and community

## Design System

### Colors
- **Primary:** `#147E7B` (Teal)
- **Accent:** `#FF7761` (Coral)
- **Background:** `#FBFCFD` (Off-white)

### Design Principles
- Minimal, structured design with strong spacing
- Consistent typography hierarchy
- Responsive design (mobile-first approach)
- Component-based, isolated, and reusable modules

## Tech Stack

- **React 18** - UI framework
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing (ready for setup)

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable common components
│   ├── layout/          # Layout wrapper components
│   └── sections/        # Page section components
├── pages/               # Page components
├── lib/                 # Utilities and constants
│   └── designTokens.js # Design system tokens
├── styles/              # Global styles
├── App.jsx             # Root component
└── main.jsx            # Application entry point
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn/pnpm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Starts the development server at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Generates optimized build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Architecture Guidelines

### Component Structure
- **Keep components small and focused** - Single responsibility principle
- **Common components** - Shared UI elements (buttons, cards, etc.)
- **Layout components** - Structural wrappers (AppLayout, etc.)
- **Section components** - Feature-specific component groups

### Design System
All design tokens (colors, typography, spacing) are centralized in `src/lib/designTokens.js`

### Styling
- TailwindCSS for utility-first styling
- Custom classes in `src/styles/index.css` for layer-based organization
- No inline CSS or CSS modules unless absolutely necessary

## Next Steps

1. Set up navigation/routing structure
2. Build core page layouts
3. Create reusable common components
4. Develop feature-specific sections
5. Implement content management

---

For more information or questions, refer to the component-specific documentation in each folder.
