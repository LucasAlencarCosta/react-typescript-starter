import React, { useCallback } from "react";
import {
  PageWrapper,
  ContentSection,
  ContactInfo,
  ContactForm,
  Input,
  Button,
} from "../components";
import { isValidEmail, isRequiredFieldValid, hasMinimumLength } from "../utils";
import { useAppDispatch, useAppSelector } from "../store";
import {
  updateFormField,
  setFormErrors,
  setSubmitting,
  setSubmitSuccess,
  setSubmitError,
  resetForm,
} from "../store/slices/contact";
import { addNotification } from "../store/slices/app";
import type {
  ContactFormErrors,
  ContactFormData,
} from "../store/slices/contact";
import styled from "styled-components";

const TextArea = styled.textarea<{ $hasError?: boolean }>`
  padding: 0.75rem;
  border-radius: 0.375rem;
  font-size: 1rem;
  background-color: #ffffff;
  border: 2px solid ${(props) => (props.$hasError ? "#ef4444" : "#e5e7eb")};
  transition: all 0.2s ease-in-out;
  resize: vertical;
  min-height: 120px;
  font-family: inherit;

  &:focus {
    border-color: ${(props) => (props.$hasError ? "#ef4444" : "#3b82f6")};
    outline: none;
    box-shadow: 0 0 0 3px
      ${(props) =>
        props.$hasError ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"};
  }

  &:disabled {
    background-color: #f3f4f6;
    color: #9ca3af;
    cursor: not-allowed;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const TextAreaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.875rem;
  color: #374151;
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.875rem;
`;

const Contact: React.FC = () => {
  const dispatch = useAppDispatch();
  const { formData, errors, isSubmitting, submitSuccess } = useAppSelector(
    (state) => state.contact
  );

  const validateForm = useCallback((): boolean => {
    const newErrors: ContactFormErrors = {};

    // Validate name
    if (!isRequiredFieldValid(formData.name)) {
      newErrors.name = "Name is required";
    }

    // Validate email
    if (!isRequiredFieldValid(formData.email)) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate message
    if (!isRequiredFieldValid(formData.message)) {
      newErrors.message = "Message is required";
    } else if (!hasMinimumLength(formData.message, 10)) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    dispatch(setFormErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  }, [formData, dispatch]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      if (name in formData) {
        dispatch(
          updateFormField({
            field: name as keyof ContactFormData,
            value,
          })
        );
      }
    },
    [dispatch, formData]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (validateForm()) {
        dispatch(setSubmitting(true));

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000));

          // Simulate success
          console.log("Form submitted:", formData);

          dispatch(setSubmitSuccess(true));
          dispatch(
            addNotification({
              type: "success",
              message: "Message sent successfully! We'll get back to you soon.",
              duration: 5000,
            })
          );

          // Reset form after successful submission
          setTimeout(() => {
            dispatch(resetForm());
          }, 2000);
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "Failed to send message. Please try again.";
          dispatch(setSubmitError(errorMessage));
          dispatch(
            addNotification({
              type: "error",
              message: errorMessage,
              duration: 5000,
            })
          );
        } finally {
          dispatch(setSubmitting(false));
        }
      } else {
        dispatch(
          addNotification({
            type: "error",
            message: "Please fix the form errors before submitting.",
            duration: 3000,
          })
        );
      }
    },
    [validateForm, formData, dispatch]
  );

  return (
    <PageWrapper>
      <h1>Contact Us</h1>
      <p>Get in touch with our team.</p>
      <ContentSection>
        <h2>Contact Information</h2>
        <ContactInfo>
          <p>
            <strong>Email:</strong> contact@example.com
          </p>
          <p>
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
          <p>
            <strong>Address:</strong> 123 Tech Street, Innovation City, IC 12345
          </p>
        </ContactInfo>

        <h2>Send us a Message</h2>
        {submitSuccess && (
          <div
            style={{
              padding: "1rem",
              marginBottom: "1rem",
              backgroundColor: "#d4edda",
              border: "1px solid #c3e6cb",
              borderRadius: "4px",
              color: "#155724",
            }}
          >
            Thank you for your message! We'll get back to you soon.
          </div>
        )}

        <ContactForm onSubmit={handleSubmit}>
          <Input
            id="name"
            name="name"
            label="Name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            disabled={isSubmitting}
            error={errors.name}
            fullWidth
            required
          />

          <Input
            id="email"
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            disabled={isSubmitting}
            error={errors.email}
            fullWidth
            required
          />

          <TextAreaWrapper>
            <Label htmlFor="message">Message</Label>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              disabled={isSubmitting}
              placeholder="Enter your message here..."
              $hasError={!!errors.message}
              required
            />
            {errors.message && <ErrorText>{errors.message}</ErrorText>}
          </TextAreaWrapper>

          <Button
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
            fullWidth
          >
            Send Message
          </Button>
        </ContactForm>
      </ContentSection>
    </PageWrapper>
  );
};

export default Contact;
