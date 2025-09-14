# Theme System Documentation

## Overview

This React TypeScript starter includes a comprehensive theme system built with styled-components, providing centralized design tokens, light/dark theme support, and type-safe theme access throughout the application.

## Architecture

The theme system consists of three main parts:

1. **Theme Definitions** (`src/styles/theme.ts`) - Color tokens, spacing, and design system values
2. **Theme Provider** (`src/styles/ThemeProvider.tsx`) - React context integration with Redux
3. **Type Definitions** (`src/styles/styled.d.ts`) - TypeScript declarations for theme access

## Theme Structure

### Color System

The theme uses a semantic color naming convention for consistency and maintainability:

```typescript
interface Colors {
  // Primary brand colors
  primary: {
    main: string; // Primary brand color
    light: string; // Lighter variant
    dark: string; // Darker variant
    contrast: string; // Text color for primary backgrounds
  };

  // Secondary colors
  secondary: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };

  // Status colors
  success: { main: string; light: string; dark: string; contrast: string };
  warning: { main: string; light: string; dark: string; contrast: string };
  error: { main: string; light: string; dark: string; contrast: string };
  info: { main: string; light: string; dark: string; contrast: string };

  // Background colors
  background: {
    primary: string; // Main background
    secondary: string; // Card/section backgrounds
    tertiary: string; // Subtle backgrounds
    inverse: string; // Inverted background
  };

  // Text colors
  text: {
    primary: string; // Main text
    secondary: string; // Muted text
    tertiary: string; // De-emphasized text
    inverse: string; // Text on dark backgrounds
    disabled: string; // Disabled text
  };

  // Border colors
  border: {
    light: string; // Subtle borders
    medium: string; // Standard borders
    dark: string; // Prominent borders
    focus: string; // Focus states
  };
}
```

### Spacing System

Consistent spacing values for layouts and components:

```typescript
spacing: {
  xs: "0.25rem"; // 4px
  sm: "0.5rem"; // 8px
  md: "1rem"; // 16px
  lg: "1.5rem"; // 24px
  xl: "2rem"; // 32px
  xxl: "3rem"; // 48px
}
```

### Typography

Typography tokens for consistent text styling:

```typescript
typography: {
  fontFamily: {
    sans: string;     // Primary font family
    mono: string;     // Monospace font
  };
  fontSize: {
    xs: string;       // 12px
    sm: string;       // 14px
    base: string;     // 16px
    lg: string;       // 18px
    xl: string;       // 20px
    '2xl': string;    // 24px
    '3xl': string;    // 30px
  };
  fontWeight: {
    normal: number;   // 400
    medium: number;   // 500
    semibold: number; // 600
    bold: number;     // 700
  };
}
```

## Usage Examples

### Basic Component Styling

```typescript
import styled from "styled-components";

const StyledCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.text.primary};
`;
```

### Interactive States

```typescript
const StyledButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.primary.contrast};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary.dark};
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.tertiary};
    color: ${({ theme }) => theme.colors.text.disabled};
    cursor: not-allowed;
  }
`;
```

### Responsive Design

```typescript
const ResponsiveContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.md};

  @media (min-width: 768px) {
    padding: ${({ theme }) => theme.spacing.lg};
  }

  @media (min-width: 1024px) {
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;
```

## Theme Toggle Implementation

### Redux Integration

The theme state is managed through Redux for persistence across the application:

```typescript
// In your component
import { useAppDispatch, useAppSelector } from "../store";
import { toggleTheme } from "../store/slices/appSlice";

const ThemeToggle = () => {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.app);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <button onClick={handleToggle}>
      Switch to {theme === "light" ? "Dark" : "Light"} Theme
    </button>
  );
};
```

### Theme Provider Setup

The ThemeProvider wraps your app and provides theme context:

```typescript
// In main.tsx
import { ThemeProvider } from "./styles/ThemeProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
```

## Accessibility Considerations

### Color Contrast

All color combinations meet WCAG 2.1 AA standards:

- **Primary text**: 7:1 contrast ratio minimum
- **Secondary text**: 4.5:1 contrast ratio minimum
- **Interactive elements**: High contrast focus states

### Focus Management

```typescript
const FocusableElement = styled.button`
  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }
`;
```

## Extending the Theme

### Adding New Color Tokens

1. Update the theme interface in `src/styles/theme.ts`:

```typescript
interface CustomColors {
  tertiary: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
}
```

2. Add values to both light and dark themes:

```typescript
export const lightTheme: Theme = {
  colors: {
    // ... existing colors
    tertiary: {
      main: "#8b5cf6",
      light: "#a78bfa",
      dark: "#7c3aed",
      contrast: "#ffffff",
    },
  },
};

export const darkTheme: Theme = {
  colors: {
    // ... existing colors
    tertiary: {
      main: "#a78bfa",
      light: "#c4b5fd",
      dark: "#8b5cf6",
      contrast: "#000000",
    },
  },
};
```

### Adding New Theme Variants

Create additional theme objects for specialized use cases:

```typescript
export const highContrastTheme: Theme = {
  colors: {
    primary: {
      main: "#000000",
      light: "#333333",
      dark: "#000000",
      contrast: "#ffffff",
    },
    background: {
      primary: "#ffffff",
      secondary: "#f8f9fa",
      tertiary: "#e9ecef",
      inverse: "#000000",
    },
    // ... other high contrast colors
  },
  // ... other theme properties
};
```

## Best Practices

### 1. Use Semantic Color Names

❌ **Don't use color names:**

```typescript
color: ${({ theme }) => theme.colors.blue500};
```

✅ **Use semantic names:**

```typescript
color: ${({ theme }) => theme.colors.primary.main};
```

### 2. Consistent Spacing

❌ **Don't use arbitrary values:**

```typescript
padding: 12px 18px;
```

✅ **Use theme tokens:**

```typescript
padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
```

### 3. Accessible Color Combinations

❌ **Don't assume contrast:**

```typescript
background: ${({ theme }) => theme.colors.primary.light};
color: ${({ theme }) => theme.colors.primary.main}; // May not have enough contrast
```

✅ **Use designed contrast pairs:**

```typescript
background: ${({ theme }) => theme.colors.primary.main};
color: ${({ theme }) => theme.colors.primary.contrast};
```

### 4. Theme-Aware Conditionals

```typescript
const AdaptiveComponent = styled.div<{ variant: "primary" | "secondary" }>`
  background-color: ${({ theme, variant }) =>
    variant === "primary"
      ? theme.colors.primary.main
      : theme.colors.secondary.main};
  color: ${({ theme, variant }) =>
    variant === "primary"
      ? theme.colors.primary.contrast
      : theme.colors.secondary.contrast};
`;
```

## Troubleshooting

### Common Issues

1. **TypeScript errors with theme access:**

   - Ensure `styled.d.ts` is properly configured
   - Check that theme interface matches your theme object structure

2. **Theme not updating:**

   - Verify ThemeProvider is wrapping your component
   - Check Redux state updates in DevTools

3. **Missing theme tokens:**
   - Add new tokens to both light and dark themes
   - Update TypeScript interface definitions

### Development Tools

Use browser DevTools to inspect theme values:

```typescript
// Add to any component for debugging
console.log("Current theme:", theme);
```

Enable Redux DevTools to monitor theme state changes.

## Performance Considerations

- Theme values are cached by styled-components
- Theme switches are optimized with React.memo where appropriate
- No runtime style calculations - all values are pre-computed

---

For more examples, see the component showcase on the Home page when running the development server.
