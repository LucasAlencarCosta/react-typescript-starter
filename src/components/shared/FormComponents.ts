import styled from "styled-components";

/**
 * Application-specific form layout components
 *
 * These are styled containers for form layouts, not interactive form elements.
 * For interactive form inputs, use components from ../ui/ instead.
 */

// Contact page info section container
export const ContactInfo = styled.div`
  background-color: ${({ theme }) => theme.colors.background.secondary};
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 2rem;
`;

// Contact form container
export const ContactForm = styled.form`
  max-width: 500px;
`;

// Generic form field wrapper
export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;
