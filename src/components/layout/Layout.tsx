import React from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";
import Header from "./Header";

const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2rem 0;
  background-color: #f8f9fa;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const Footer = styled.footer`
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
  text-align: center;

  p {
    margin: 0;
    opacity: 0.8;
  }
`;

// Styled components for page content
export const PageWrapper = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;

  h1 {
    color: #2c3e50;
    margin-bottom: 1rem;
    border-bottom: 2px solid #3498db;
    padding-bottom: 0.5rem;
  }

  h2 {
    color: #34495e;
    margin-top: 2rem;
    margin-bottom: 1rem;
  }
`;

export const ContentSection = styled.div`
  margin-top: 2rem;
`;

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
