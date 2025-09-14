import styled from "styled-components";
import { Link } from "react-router-dom";

export const StyledHeader = styled.header`
  background-color: ${({ theme }) => theme.colors.text.primary};
  color: ${({ theme }) => theme.colors.text.inverse};
  padding: 1rem 0;
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

export const Logo = styled.div`
  a {
    color: ${({ theme }) => theme.colors.text.inverse};
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: bold;
    letter-spacing: 1px;
    transition: color 0.3s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primary[500]};
    }
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const NavLink = styled(Link)<{ $isActive: boolean }>`
  color: ${({ theme }) => theme.colors.text.inverse};
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  background-color: ${(props) =>
    props.$isActive ? props.theme.colors.primary[500] : "transparent"};

  &:hover {
    background-color: ${(props) =>
      props.$isActive
        ? props.theme.colors.primary[500]
        : props.theme.colors.text.secondary};
    color: ${(props) =>
      props.$isActive
        ? props.theme.colors.text.inverse
        : props.theme.colors.primary[500]};
  }
`;

export const ThemeToggle = styled.button`
  background: ${({ theme }) => theme.colors.background.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  border: 2px solid ${({ theme }) => theme.colors.border.medium};
  border-radius: 0.375rem;
  padding: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;

  &:hover {
    background: ${({ theme }) => theme.colors.background.secondary};
    border-color: ${({ theme }) => theme.colors.primary[500]};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary[50]};
  }
`;
