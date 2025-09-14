import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header";
import { LayoutWrapper, MainContent, Container, Footer } from "./styles";

const Layout: React.FC = () => {
  return (
    <LayoutWrapper>
      <Header />
      <MainContent>
        <Container>
          <Outlet />
        </Container>
      </MainContent>
      <Footer>
        <Container>
          <p>&copy; 2025 React Starter. All rights reserved.</p>
        </Container>
      </Footer>
    </LayoutWrapper>
  );
};

export default Layout;
