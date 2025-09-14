import React from "react";
import styled from "styled-components";
import type { Theme } from "../../styles/theme";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  loading?: boolean;
}

const StyledButton = styled.button<{
  $variant: "primary" | "secondary" | "danger" | "outline";
  $size: "small" | "medium" | "large";
  $fullWidth: boolean;
  $loading: boolean;
  theme: Theme;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  border-radius: 0.375rem;
  transition: all 0.2s ease-in-out;
  cursor: ${(props) =>
    props.disabled || props.$loading ? "not-allowed" : "pointer"};
  opacity: ${(props) => (props.disabled || props.$loading ? 0.6 : 1)};
  width: ${(props) => (props.$fullWidth ? "100%" : "auto")};

  /* Size variants */
  ${(props) => {
    switch (props.$size) {
      case "small":
        return `
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        `;
      case "large":
        return `
          padding: 1rem 2rem;
          font-size: 1.125rem;
        `;
      default:
        return `
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
        `;
    }
  }}

  /* Color variants */
  ${(props) => {
    switch (props.$variant) {
      case "secondary":
        return `
          background-color: ${props.theme.colors.secondary[500]};
          color: ${props.theme.colors.text.inverse};
          border: 2px solid ${props.theme.colors.secondary[500]};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.secondary[600]};
            border-color: ${props.theme.colors.secondary[600]};
          }
        `;
      case "danger":
        return `
          background-color: ${props.theme.colors.error[500]};
          color: ${props.theme.colors.text.inverse};
          border: 2px solid ${props.theme.colors.error[500]};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.error[600]};
            border-color: ${props.theme.colors.error[600]};
          }
        `;
      case "outline":
        return `
          background-color: transparent;
          color: ${props.theme.colors.primary[500]};
          border: 2px solid ${props.theme.colors.primary[500]};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primary[500]};
            color: ${props.theme.colors.text.inverse};
          }
        `;
      default:
        return `
          background-color: ${props.theme.colors.primary[500]};
          color: ${props.theme.colors.text.inverse};
          border: 2px solid ${props.theme.colors.primary[500]};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primary[600]};
            border-color: ${props.theme.colors.primary[600]};
          }
        `;
    }
  }}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary[50]};
  }
`;

const LoadingSpinner = styled.div`
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  loading = false,
  disabled,
  ...props
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $loading={loading}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner />}
      {children}
    </StyledButton>
  );
};

export default Button;
