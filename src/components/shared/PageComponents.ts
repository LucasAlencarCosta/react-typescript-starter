import styled from "styled-components";

// Page wrapper component
export const PageWrapper = styled.div`
  background: ${({ theme }) => theme.colors.background.primary};
  border-radius: 8px;
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  margin-bottom: 2rem;

  h1 {
    color: ${({ theme }) => theme.colors.text.primary};
    margin-bottom: 1rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary[500]};
    padding-bottom: 0.5rem;
  }

  h2 {
    color: ${({ theme }) => theme.colors.text.secondary};
    margin-top: 2rem;
    margin-bottom: 1rem;
  }
`;

// Content section
export const ContentSection = styled.div`
  margin-top: 2rem;
`;
