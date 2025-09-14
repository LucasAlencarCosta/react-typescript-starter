/**
 * Form validation utility functions
 */

/**
 * Validates an email address format
 * @param email - The email address to validate
 * @returns true if the email format is valid
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates a required field (non-empty after trimming)
 * @param value - The value to validate
 * @returns true if the field has a value
 */
export const isRequiredFieldValid = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Validates minimum length for a field
 * @param value - The value to validate
 * @param minLength - Minimum required length
 * @returns true if the value meets minimum length
 */
export const hasMinimumLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength;
};

/**
 * Validates maximum length for a field
 * @param value - The value to validate
 * @param maxLength - Maximum allowed length
 * @returns true if the value doesn't exceed maximum length
 */
export const isWithinMaxLength = (
  value: string,
  maxLength: number
): boolean => {
  return value.length <= maxLength;
};

/**
 * Validates a phone number format (basic validation)
 * @param phone - The phone number to validate
 * @returns true if the phone format is valid
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-()]/g, ""));
};
