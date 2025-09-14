import React from "react";
import styled from "styled-components";
import type { Theme } from "../../styles/theme";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  variant?: "outlined" | "filled";
}

const InputWrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: ${(props) => (props.$fullWidth ? "100%" : "auto")};
  margin-bottom: 1rem;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: 0.25rem;
`;

const StyledInput = styled.input<{
  $hasError?: boolean;
  $variant?: "outlined" | "filled";
  theme: Theme;
}>`
  padding: 0.75rem;
  border-radius: 0.375rem;
  font-size: 1rem;
  transition: all 0.2s ease-in-out;

  ${(props) =>
    props.$variant === "filled"
      ? `
    background-color: ${props.theme.colors.neutral[50]};
    border: 1px solid ${props.theme.colors.border.light};
    
    &:focus {
      background-color: ${props.theme.colors.background.primary};
      border-color: ${props.theme.colors.primary[500]};
      outline: none;
      box-shadow: 0 0 0 3px ${props.theme.colors.primary[50]};
    }
  `
      : `
    background-color: ${props.theme.colors.background.primary};
    border: 2px solid ${props.theme.colors.border.light};
    
    &:focus {
      border-color: ${props.theme.colors.primary[500]};
      outline: none;
      box-shadow: 0 0 0 3px ${props.theme.colors.primary[50]};
    }
  `}

  ${(props) =>
    props.$hasError &&
    `
    border-color: ${props.theme.colors.error[500]};
    
    &:focus {
      border-color: ${props.theme.colors.error[500]};
      box-shadow: 0 0 0 3px ${props.theme.colors.error[50]};
    }
  `}
  
  &:disabled {
    background-color: ${({ theme }) => theme.colors.neutral[100]};
    color: ${({ theme }) => theme.colors.text.disabled};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.placeholder};
  }
`;

const ErrorText = styled.span`
  color: ${({ theme }) => theme.colors.error[500]};
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

const Input: React.FC<InputProps> = ({
  label,
  error,
  fullWidth = false,
  variant = "outlined",
  className,
  ...props
}) => {
  return (
    <InputWrapper $fullWidth={fullWidth} className={className}>
      {label && <Label htmlFor={props.id}>{label}</Label>}
      <StyledInput $hasError={!!error} $variant={variant} {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
};

export default Input;
