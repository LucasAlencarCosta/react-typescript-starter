import { createSlice } from "@reduxjs/toolkit";
import { contactReducers } from "./reducers";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactState {
  formData: ContactFormData;
  errors: ContactFormErrors;
  isSubmitting: boolean;
  submitSuccess: boolean;
  submitError: string | null;
}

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

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: contactReducers,
});

export const {
  updateFormField,
  setFormData,
  setFormErrors,
  clearFormError,
  clearAllErrors,
  setSubmitting,
  setSubmitSuccess,
  setSubmitError,
  resetForm,
} = contactSlice.actions;

export default contactSlice.reducer;
