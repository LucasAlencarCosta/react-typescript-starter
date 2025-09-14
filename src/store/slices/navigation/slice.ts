import { createSlice } from "@reduxjs/toolkit";
import { navigationReducers } from "./reducers";

export interface NavigationState {
  currentPath: string;
  previousPath: string | null;
  isMenuOpen: boolean;
  breadcrumbs: string[];
  navigationHistory: string[];
}

const initialState: NavigationState = {
  currentPath: "/",
  previousPath: null,
  isMenuOpen: false,
  breadcrumbs: ["Home"],
  navigationHistory: ["/"],
};

const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: navigationReducers,
});

export const {
  setCurrentPath,
  toggleMenu,
  setMenuOpen,
  setBreadcrumbs,
  clearNavigationHistory,
  goBack,
} = navigationSlice.actions;

export default navigationSlice.reducer;
