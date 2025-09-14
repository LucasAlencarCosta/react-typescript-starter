import { type PayloadAction } from "@reduxjs/toolkit";
import type { AppState, NotificationState } from "./slice";

export const appReducers = {
  setLoading: (state: AppState, action: PayloadAction<boolean>) => {
    state.isLoading = action.payload;
  },

  setTheme: (state: AppState, action: PayloadAction<"light" | "dark">) => {
    state.theme = action.payload;
  },

  toggleTheme: (state: AppState) => {
    state.theme = state.theme === "light" ? "dark" : "light";
  },

  setSidebarCollapsed: (state: AppState, action: PayloadAction<boolean>) => {
    state.sidebarCollapsed = action.payload;
  },

  toggleSidebar: (state: AppState) => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
  },

  addNotification: (
    state: AppState,
    action: PayloadAction<Omit<NotificationState, "id">>
  ) => {
    const notification: NotificationState = {
      id: `notification-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`,
      ...action.payload,
    };
    state.notifications.push(notification);
  },

  removeNotification: (state: AppState, action: PayloadAction<string>) => {
    state.notifications = state.notifications.filter(
      (notification) => notification.id !== action.payload
    );
  },

  clearAllNotifications: (state: AppState) => {
    state.notifications = [];
  },

  setLastUpdated: (state: AppState, action: PayloadAction<string>) => {
    state.lastUpdated = action.payload;
  },

  updateUserPreferences: (
    state: AppState,
    action: PayloadAction<Partial<AppState["userPreferences"]>>
  ) => {
    state.userPreferences = {
      ...state.userPreferences,
      ...action.payload,
    };
  },

  resetApp: (state: AppState) => {
    // Reset to initial state but preserve user preferences
    const preferences = state.userPreferences;
    const initialState: AppState = {
      isLoading: false,
      theme: "light",
      sidebarCollapsed: false,
      notifications: [],
      lastUpdated: null,
      appVersion: "1.0.0",
      userPreferences: {
        language: "en",
        timezone: "UTC",
        dateFormat: "MM/DD/YYYY",
      },
    };
    Object.assign(state, initialState);
    state.userPreferences = preferences;
  },
};
