import { type PayloadAction } from "@reduxjs/toolkit";
import type { ContactState, ContactFormData, ContactFormErrors } from "./slice";

export const contactReducers = {
  updateFormField: (
    state: ContactState,
    action: PayloadAction<{ field: keyof ContactFormData; value: string }>
  ) => {
    const { field, value } = action.payload;
    state.formData[field] = value;

    // Clear error when user starts typing
    if (state.errors[field]) {
      delete state.errors[field];
    }
  },

  setFormData: (
    state: ContactState,
    action: PayloadAction<ContactFormData>
  ) => {
    state.formData = action.payload;
  },

  setFormErrors: (
    state: ContactState,
    action: PayloadAction<ContactFormErrors>
  ) => {
    state.errors = action.payload;
  },

  clearFormError: (
    state: ContactState,
    action: PayloadAction<keyof ContactFormErrors>
  ) => {
    delete state.errors[action.payload];
  },

  clearAllErrors: (state: ContactState) => {
    state.errors = {};
  },

  setSubmitting: (state: ContactState, action: PayloadAction<boolean>) => {
    state.isSubmitting = action.payload;
  },

  setSubmitSuccess: (state: ContactState, action: PayloadAction<boolean>) => {
    state.submitSuccess = action.payload;
    if (action.payload) {
      state.submitError = null;
    }
  },

  setSubmitError: (
    state: ContactState,
    action: PayloadAction<string | null>
  ) => {
    state.submitError = action.payload;
    if (action.payload) {
      state.submitSuccess = false;
    }
  },

  resetForm: (state: ContactState) => {
    const initialState: ContactState = {
      formData: {
        name: "",
        email: "",
        message: "",
      },
      errors: {},
      isSubmitting: false,
      submitSuccess: false,
      submitError: null,
    };
    state.formData = initialState.formData;
    state.errors = {};
    state.submitSuccess = false;
    state.submitError = null;
    state.isSubmitting = false;
  },
};
