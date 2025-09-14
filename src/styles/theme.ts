export interface Theme {
  colors: {
    // Primary brand colors
    primary: {
      50: string;
      100: string;
      500: string;
      600: string;
      700: string;
    };

    // Secondary colors
    secondary: {
      500: string;
      600: string;
      700: string;
    };

    // Semantic colors
    success: {
      50: string;
      500: string;
      700: string;
      800: string;
    };

    error: {
      50: string;
      500: string;
      600: string;
      800: string;
    };

    warning: {
      50: string;
      500: string;
      800: string;
    };

    info: {
      50: string;
      500: string;
      800: string;
    };

    // Neutral colors
    neutral: {
      50: string;
      100: string;
      200: string;
      300: string;
      400: string;
      500: string;
      600: string;
      700: string;
      800: string;
      900: string;
      white: string;
    };

    // Background colors
    background: {
      primary: string;
      secondary: string;
      tertiary: string;
    };

    // Border colors
    border: {
      light: string;
      medium: string;
      dark: string;
    };

    // Text colors
    text: {
      primary: string;
      secondary: string;
      tertiary: string;
      inverse: string;
      disabled: string;
      placeholder: string;
    };
  };

  // Shadow tokens
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };

  // Focus ring
  focus: {
    ring: string;
    ringOffset: string;
  };
}

export const lightTheme: Theme = {
  colors: {
    primary: {
      50: "rgba(59, 130, 246, 0.1)",
      100: "#dbeafe",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
    },

    secondary: {
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
    },

    success: {
      50: "#d4edda",
      500: "#28a745",
      700: "#155724",
      800: "#0c4128",
    },

    error: {
      50: "#f8d7da",
      500: "#ef4444",
      600: "#dc2626",
      800: "#721c24",
    },

    warning: {
      50: "#fff3cd",
      500: "#ffc107",
      800: "#856404",
    },

    info: {
      50: "#d1ecf1",
      500: "#17a2b8",
      800: "#0c5460",
    },

    neutral: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6c757d",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
      white: "#ffffff",
    },

    background: {
      primary: "#ffffff",
      secondary: "#f8f9fa",
      tertiary: "#f1f3f4",
    },

    border: {
      light: "#e5e7eb",
      medium: "#d1d5db",
      dark: "#9ca3af",
    },

    text: {
      primary: "#2c3e50",
      secondary: "#34495e",
      tertiary: "#495057",
      inverse: "#ffffff",
      disabled: "#9ca3af",
      placeholder: "#9ca3af",
    },
  },

  shadows: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
    md: "0 2px 4px rgba(0, 0, 0, 0.1)",
    lg: "0 4px 12px rgba(0, 0, 0, 0.15)",
    xl: "0 8px 25px rgba(0, 0, 0, 0.15)",
  },

  focus: {
    ring: "rgba(59, 130, 246, 0.1)",
    ringOffset: "#ffffff",
  },
};

export const darkTheme: Theme = {
  colors: {
    primary: {
      50: "rgba(96, 165, 250, 0.1)",
      100: "#1e3a8a",
      500: "#60a5fa",
      600: "#3b82f6",
      700: "#2563eb",
    },

    secondary: {
      500: "#9ca3af",
      600: "#6b7280",
      700: "#4b5563",
    },

    success: {
      50: "#064e3b",
      500: "#10b981",
      700: "#047857",
      800: "#065f46",
    },

    error: {
      50: "#7f1d1d",
      500: "#f87171",
      600: "#ef4444",
      800: "#b91c1c",
    },

    warning: {
      50: "#78350f",
      500: "#f59e0b",
      800: "#92400e",
    },

    info: {
      50: "#164e63",
      500: "#06b6d4",
      800: "#155e75",
    },

    neutral: {
      50: "#1f2937",
      100: "#374151",
      200: "#4b5563",
      300: "#6b7280",
      400: "#9ca3af",
      500: "#d1d5db",
      600: "#e5e7eb",
      700: "#f3f4f6",
      800: "#f9fafb",
      900: "#ffffff",
      white: "#0f172a",
    },

    background: {
      primary: "#0f172a",
      secondary: "#1e293b",
      tertiary: "#334155",
    },

    border: {
      light: "#334155",
      medium: "#475569",
      dark: "#64748b",
    },

    text: {
      primary: "#f1f5f9",
      secondary: "#cbd5e1",
      tertiary: "#94a3b8",
      inverse: "#0f172a",
      disabled: "#64748b",
      placeholder: "#64748b",
    },
  },

  shadows: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.3)",
    md: "0 2px 4px rgba(0, 0, 0, 0.3)",
    lg: "0 4px 12px rgba(0, 0, 0, 0.4)",
    xl: "0 8px 25px rgba(0, 0, 0, 0.5)",
  },

  focus: {
    ring: "rgba(96, 165, 250, 0.2)",
    ringOffset: "#0f172a",
  },
};
