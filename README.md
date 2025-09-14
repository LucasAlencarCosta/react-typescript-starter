# React + TypeScript Starter

A modern, production-ready React TypeScript starter template with Redux Toolkit, comprehensive theme system, styled-components, and Vite. Features a clean architecture with centralized design tokens and light/dark theme support.

## ✨ Features

- ⚡ **Vite** - Lightning-fast build tool and dev server
- 🔷 **TypeScript** - Full type safety with strict configuration
- ⚛️ **React 19** - Latest React with modern patterns
- 🗃️ **Redux Toolkit** - Efficient state management with RTK
- 💅 **Styled Components** - CSS-in-JS with comprehensive theming
- 🎨 **Theme System** - Centralized design tokens with light/dark themes
- 🧩 **Component Library** - Reusable UI components with consistent styling
- 🔍 **ESLint** - Code linting with TypeScript integration
- 📁 **Clean Architecture** - Organized folder structure and separation of concerns
- 🌗 **Accessibility** - Theme-aware color contrast and ARIA support

## 🎨 Theme System

This starter includes a comprehensive theme system with:

- **100+ centralized color tokens** with semantic naming
- **Light/Dark theme support** with smooth transitions
- **Type-safe theme access** throughout the application
- **Consistent design language** across all components
- **Easy customization** for brand-specific styling

### Theme Features

- Semantic color naming (primary, secondary, success, error, etc.)
- Intelligent contrast ratios for accessibility
- Redux-integrated theme persistence
- Responsive design tokens
- Shadow and elevation system

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/          # Layout components (Header, Layout)
│   │   ├── Header/      # Header with theme toggle
│   │   └── Layout/      # Main layout wrapper
│   ├── shared/          # Shared components and utilities
│   │   ├── FormComponents.ts    # Form-related components
│   │   ├── PageComponents.ts    # Page layout components
│   │   └── NotificationSystem.tsx # Global notifications
│   └── ui/              # Core UI components
│       ├── Button/      # Themed button component
│       └── Input/       # Themed input component
├── pages/               # Route components
│   ├── Home.tsx         # Homepage with component showcase
│   ├── About.tsx        # About page
│   └── Contact.tsx      # Contact form page
├── store/               # Redux store configuration
│   ├── slices/          # Feature-based state slices
│   │   ├── appSlice.ts       # App state (theme, loading)
│   │   ├── contactSlice.ts   # Contact form state
│   │   └── navigationSlice.ts # Navigation state
│   └── index.ts         # Store setup with typed hooks
├── styles/              # Theme and styling system
│   ├── theme.ts         # Theme definitions and tokens
│   ├── ThemeProvider.tsx # Theme context provider
│   ├── GlobalStyle.ts   # Global styles
│   └── styled.d.ts      # TypeScript theme declarations
├── utils/               # Utility functions
│   ├── hooks.ts         # Custom React hooks
│   ├── navigation.ts    # Navigation utilities
│   ├── string.ts        # String manipulation
│   └── validation.ts    # Form validation helpers
└── main.tsx            # App entry point with providers
```

## 🚀 Quick Start

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd react-typescript-starter
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) to view the application.

4. **Build for production**
   ```bash
   npm run build
   ```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (TypeScript check + Vite build)
- `npm run lint` - Run ESLint with auto-fix
- `npm run preview` - Preview production build locally

### Theme System Usage

Access theme tokens in your styled components:

```typescript
import styled from "styled-components";

const StyledButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.primary.contrast};
  border: 1px solid ${({ theme }) => theme.colors.border.light};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary.dark};
  }
`;
```

Toggle themes programmatically:

```typescript
import { useAppDispatch } from "../store";
import { toggleTheme } from "../store/slices/appSlice";

const MyComponent = () => {
  const dispatch = useAppDispatch();

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return <button onClick={handleThemeToggle}>Toggle Theme</button>;
};
```

### State Management

Redux Toolkit with modern patterns:

- **RTK Slices** for feature-based state organization
- **Typed hooks** (`useAppDispatch`, `useAppSelector`) for better DX
- **Immer integration** for immutable state updates
- **Redux DevTools** support in development

### Component Development

Create new themed components:

```typescript
import styled from "styled-components";

const MyComponent = styled.div`
  background: ${({ theme }) => theme.colors.background.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
`;
```

## 🧪 Testing Strategy

The architecture supports comprehensive testing:

```typescript
// Example: Testing Redux slices
import { configureStore } from "@reduxjs/toolkit";
import { appSlice } from "../store/slices/appSlice";

test("toggleTheme switches between light and dark", () => {
  const store = configureStore({
    reducer: { app: appSlice.reducer },
  });

  expect(store.getState().app.theme).toBe("light");

  store.dispatch(appSlice.actions.toggleTheme());
  expect(store.getState().app.theme).toBe("dark");
});
```

## 🎯 Architecture Benefits

- **Type Safety**: Full TypeScript coverage with strict configuration
- **Maintainable**: Centralized theme system eliminates style duplication
- **Scalable**: Modular architecture supports large-scale applications
- **Accessible**: Theme-aware color contrast and semantic markup
- **Developer Experience**: Hot reload, type checking, and comprehensive tooling
- **Performance**: Optimized bundle size (297KB/96KB gzipped)

## 🔧 Customization

### Adding New Themes

Extend the theme system in `src/styles/theme.ts`:

```typescript
export const themes = {
  light: {
    /* existing light theme */
  },
  dark: {
    /* existing dark theme */
  },
  highContrast: {
    colors: {
      primary: { main: "#000000", contrast: "#ffffff" },
      // ... additional high contrast colors
    },
  },
};
```

### Creating New Components

1. Add component to `src/components/ui/`
2. Use theme tokens for styling
3. Export from `src/components/ui/index.ts`
4. Add to component showcase in `Home.tsx`

### Extending State Management

1. Create new slice in `src/store/slices/`
2. Add to store configuration in `src/store/index.ts`
3. Use typed hooks for type safety

## 📦 Dependencies

### Core

- **React 19** - Latest React with concurrent features
- **TypeScript 5.6** - Modern TypeScript with latest features
- **Vite 7.1** - Fast build tool and dev server

### State Management

- **Redux Toolkit** - Modern Redux with batteries included
- **React Redux** - Official React bindings for Redux

### Styling

- **Styled Components 6.1** - CSS-in-JS with full theming support

### Development Tools

- **ESLint** - Code linting with TypeScript rules
- **@types packages** - TypeScript definitions for all dependencies

## 🚀 Production Ready

This starter is production-ready with:

- **Optimized builds** with code splitting
- **Type safety** preventing runtime errors
- **Performance monitoring** ready for integration
- **SEO friendly** with proper meta tags
- **Progressive enhancement** patterns

---

**Start building amazing React applications!** 🎉

Built with ❤️ using modern web technologies.
