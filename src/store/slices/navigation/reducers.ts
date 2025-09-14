import { type PayloadAction } from "@reduxjs/toolkit";
import type { NavigationState } from "./slice";

// Helper function to generate breadcrumbs from path
const generateBreadcrumbs = (path: string): string[] => {
  const pathMap: Record<string, string> = {
    "/": "Home",
    "/about": "About",
    "/contact": "Contact",
  };

  return [pathMap[path] || "Page"];
};

export const navigationReducers = {
  setCurrentPath: (state: NavigationState, action: PayloadAction<string>) => {
    state.previousPath = state.currentPath;
    state.currentPath = action.payload;

    // Add to navigation history if it's a new path
    if (!state.navigationHistory.includes(action.payload)) {
      state.navigationHistory.push(action.payload);
    }

    // Update breadcrumbs based on current path
    state.breadcrumbs = generateBreadcrumbs(action.payload);
  },

  toggleMenu: (state: NavigationState) => {
    state.isMenuOpen = !state.isMenuOpen;
  },

  setMenuOpen: (state: NavigationState, action: PayloadAction<boolean>) => {
    state.isMenuOpen = action.payload;
  },

  setBreadcrumbs: (state: NavigationState, action: PayloadAction<string[]>) => {
    state.breadcrumbs = action.payload;
  },

  clearNavigationHistory: (state: NavigationState) => {
    state.navigationHistory = [state.currentPath];
  },

  goBack: (state: NavigationState) => {
    if (state.previousPath) {
      const temp = state.currentPath;
      state.currentPath = state.previousPath;
      state.previousPath = temp;
      state.breadcrumbs = generateBreadcrumbs(state.currentPath);
    }
  },
};
