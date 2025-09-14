import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store";
import { setCurrentPath } from "../../../store/slices/navigation";
import { toggleTheme } from "../../../store/slices/app";
import {
  StyledHeader,
  Container,
  Logo,
  Nav,
  NavLink,
  ThemeToggle,
} from "./styles";

const Header: React.FC = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { currentPath } = useAppSelector((state) => state.navigation);
  const { theme } = useAppSelector((state) => state.app);

  // Update Redux state when route changes
  useEffect(() => {
    if (location.pathname !== currentPath) {
      dispatch(setCurrentPath(location.pathname));
    }
  }, [location.pathname, currentPath, dispatch]);

  const checkIfNavigationLinkIsActive = (linkPath: string): boolean => {
    return currentPath === linkPath;
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <StyledHeader>
      <Container>
        <Logo>
          <Link to="/">React Starter</Link>
        </Logo>
        <Nav>
          <NavLink to="/" $isActive={checkIfNavigationLinkIsActive("/")}>
            Home
          </NavLink>
          <NavLink
            to="/about"
            $isActive={checkIfNavigationLinkIsActive("/about")}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            $isActive={checkIfNavigationLinkIsActive("/contact")}
          >
            Contact
          </NavLink>
          <ThemeToggle
            onClick={handleThemeToggle}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </ThemeToggle>
        </Nav>
      </Container>
    </StyledHeader>
  );
};

export default Header;
