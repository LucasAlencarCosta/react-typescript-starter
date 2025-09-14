import { createSlice } from "@reduxjs/toolkit";
import { appReducers } from "./reducers";

export interface NotificationState {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}

export interface AppState {
  isLoading: boolean;
  theme: "light" | "dark";
  sidebarCollapsed: boolean;
  notifications: NotificationState[];
  lastUpdated: string | null;
  appVersion: string;
  userPreferences: {
    language: string;
    timezone: string;
    dateFormat: string;
  };
}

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

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: appReducers,
});

export const {
  setLoading,
  setTheme,
  toggleTheme,
  setSidebarCollapsed,
  toggleSidebar,
  addNotification,
  removeNotification,
  clearAllNotifications,
  setLastUpdated,
  updateUserPreferences,
  resetApp,
} = appSlice.actions;

export default appSlice.reducer;
