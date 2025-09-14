import { createContext } from "react";
import type { Theme } from "./theme";

export interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);
