# Contributing Guide

Thank you for your interest in contributing to this React TypeScript starter template! This guide will help you get started with development and contribution.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Development Setup

1. **Fork and clone the repository**

   ```bash
   git clone https://github.com/yourusername/react-typescript-starter.git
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

4. **Run linting**
   ```bash
   npm run lint
   ```

## 📁 Project Structure

Understanding the project structure will help you contribute effectively:

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout components
│   ├── shared/         # Shared utilities
│   └── ui/             # Core UI components
├── pages/              # Route components
├── store/              # Redux store and slices
├── styles/             # Theme system and global styles
└── utils/              # Utility functions
```

## 🎨 Theme System

This project uses a comprehensive theme system. When contributing:

### Adding New Components

1. Use theme tokens instead of hardcoded values
2. Follow the existing component patterns
3. Ensure accessibility (color contrast, focus states)
4. Add to the component showcase if applicable

Example:

```typescript
const StyledComponent = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: ${({ theme }) => theme.spacing.md};
`;
```

### Extending the Theme

1. Add new tokens to `src/styles/theme.ts`
2. Update TypeScript interfaces
3. Ensure both light and dark theme support
4. Document new tokens in `THEME.md`

## 🧪 Code Quality

### TypeScript

- Use strict TypeScript configuration
- Provide proper type annotations
- Avoid `any` types when possible
- Use interface/type definitions for complex objects

### Styling

- Use styled-components with theme integration
- Follow mobile-first responsive design
- Ensure accessibility standards (WCAG 2.1 AA)
- Use semantic HTML elements

### State Management

- Use Redux Toolkit for global state
- Keep slices focused and minimal
- Use typed hooks (`useAppDispatch`, `useAppSelector`)
- Follow immutable update patterns

## 📝 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) for clear and meaningful commit messages:

### Commit Types

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation updates
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Examples

```bash
feat: add dark mode toggle to header component
fix: resolve theme context provider type issues
docs: update theme system documentation
style: improve button component hover states
refactor: consolidate duplicate layout components
```

## 🔍 Code Review Process

### Before Submitting PR

1. **Test your changes thoroughly**

   - Run `npm run dev` and test functionality
   - Run `npm run build` to ensure production build works
   - Run `npm run lint` to check for code issues

2. **Check accessibility**

   - Verify color contrast ratios
   - Test keyboard navigation
   - Ensure screen reader compatibility

3. **Update documentation**
   - Update README.md if needed
   - Add to THEME.md for theme-related changes
   - Update CHANGELOG.md for significant changes

### PR Guidelines

- **Clear title and description** explaining the changes
- **Reference related issues** if applicable
- **Include screenshots** for UI changes
- **Keep PRs focused** - one feature/fix per PR
- **Write meaningful commit messages**

## 🐛 Reporting Issues

When reporting bugs or requesting features:

### Bug Reports

Include:

- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/OS information
- Screenshots if applicable

### Feature Requests

Include:

- Use case description
- Proposed solution
- Alternative solutions considered
- Additional context

## 🎯 Contribution Areas

We welcome contributions in these areas:

### 🧩 Components

- New UI components following theme system
- Component variants and improvements
- Accessibility enhancements
- Animation and interaction improvements

### 🎨 Design System

- New theme tokens and color schemes
- Typography improvements
- Spacing and layout enhancements
- Icon system integration

### 🔧 Developer Experience

- Build process improvements
- Development tooling enhancements
- Documentation improvements
- Code organization and cleanup

### 📚 Documentation

- Usage examples and tutorials
- Best practices documentation
- API documentation
- Video tutorials or demos

## ❓ Questions?

Feel free to:

- Open an issue for questions
- Start a discussion for broader topics
- Reach out to maintainers directly

## 🙏 Recognition

Contributors will be recognized in:

- README.md contributors section
- CHANGELOG.md for significant contributions
- Release notes for major features

Thank you for helping make this starter template better for everyone! 🎉
