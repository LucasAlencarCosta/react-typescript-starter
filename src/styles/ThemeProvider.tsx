import React from "react";
import type { ReactNode } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { useAppSelector } from "../store";
import { lightTheme, darkTheme } from "./theme";
import { ThemeContext, type ThemeContextValue } from "./contexts";

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const currentTheme = useAppSelector((state) => state.app.theme);
  const isDark = currentTheme === "dark";
  const theme = isDark ? darkTheme : lightTheme;

  const contextValue: ThemeContextValue = {
    theme,
    isDark,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

// Default export for fast refresh compatibility
export default ThemeProvider;
