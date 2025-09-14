# Components Architecture

This folder contains all reusable components organized by their purpose and scope.

## Folder Structure

### `/ui/` - Design System Components

Contains reusable, interactive components that form the design system. These components:

- Have TypeScript interfaces for props
- Include validation and error states
- Follow consistent styling patterns
- Are framework-agnostic and highly reusable

**Examples:** `Input`, `Button`, `Select`, `Modal`, `Card`

```tsx
// Usage example
import { Button, Input } from '../components/ui';

<Input
  label="Email"
  type="email"
  error={errors.email}
  onChange={handleChange}
/>
<Button variant="primary" loading={isSubmitting}>
  Submit
</Button>
```

### `/shared/` - Application Components

Contains application-specific components and styled containers:

- Layout containers and wrappers
- Application-specific styled components
- Utility components (NotificationSystem, DevTools)

**Examples:** `PageWrapper`, `ContactForm`, `ContactInfo`, `NotificationSystem`

```tsx
// Usage example
import { PageWrapper, ContentSection } from "../components/shared";

<PageWrapper>
  <ContentSection>{/* Page content */}</ContentSection>
</PageWrapper>;
```

### `/layout/` - Layout Components

Contains components that define the application structure:

- Main layout wrapper
- Header and navigation
- Footer

**Examples:** `Layout`, `Header`

## Import Strategy

All components are re-exported through `index.ts` files for clean imports:

```tsx
// ✅ Good - Clean imports
import { Button, Input } from "../components/ui";
import { PageWrapper, ContactForm } from "../components/shared";
import { Header } from "../components/layout";

// ❌ Avoid - Direct file imports
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
```

## When to Use Which

- **Use `ui/` components** when you need interactive, reusable form elements or design system components
- **Use `shared/` components** for layout containers, application-specific styling, or utility components
- **Use `layout/` components** for structural elements like headers, footers, and main layout

This separation ensures:

- **Reusability**: UI components can be used anywhere
- **Maintainability**: Clear separation of concerns
- **Scalability**: Easy to add new components in the right place
- **Consistency**: Design system components ensure uniform styling
