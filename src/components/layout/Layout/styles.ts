import styled from 'styled-components';

export const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 2rem 0;
  background-color: #f8f9fa;
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

export const Footer = styled.footer`
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
  text-align: center;

  p {
    margin: 0;
    opacity: 0.8;
  }
`;
