import React, { useState } from "react";
import styled from "styled-components";
import { PageWrapper, ContentSection } from "../components/shared";
import { Button, Input } from "../components/ui";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleTheme } from "../store/slices/app";

const ComponentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ComponentSection = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
`;

const ComponentTitle = styled.h3`
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text.tertiary};
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ThemeShowcase = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const ColorSwatch = styled.div<{ $color: string }>`
  background-color: ${(props) => props.$color};
  height: 3rem;
  border-radius: 0.375rem;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.inverse};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
`;

const HomeContainer = styled.div`
  width: 100%;
`;

const FeatureList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const FeatureItem = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border.light};

  h3 {
    margin: 0 0 0.5rem 0;
    color: ${({ theme }) => theme.colors.text.primary};
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const Home: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const [errorExample, setErrorExample] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.app);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <PageWrapper>
      <HomeContainer>
        <h1>React TypeScript Starter</h1>
        <p>
          A modern React starter with TypeScript, Redux Toolkit, and
          styled-components.
        </p>

        <ContentSection>
          <h2>UI Components Library</h2>
          <p>
            Here are some examples of the reusable UI components included in
            this starter:
          </p>

          <ComponentGrid>
            <ComponentSection>
              <ComponentTitle>Button Variants</ComponentTitle>
              <ButtonGroup>
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="danger">Danger Button</Button>
                <Button variant="outline">Outline Button</Button>
                <Button variant="primary" size="small">
                  Small Button
                </Button>
                <Button variant="primary" size="large">
                  Large Button
                </Button>
                <Button variant="primary" disabled>
                  Disabled Button
                </Button>
                <Button
                  variant="primary"
                  loading={loading}
                  onClick={handleLoadingDemo}
                >
                  {loading ? "Loading..." : "Loading Demo"}
                </Button>
              </ButtonGroup>
            </ComponentSection>

            <ComponentSection>
              <ComponentTitle>Input Components</ComponentTitle>
              <InputGroup>
                <Input
                  placeholder="Regular input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <Input
                  placeholder="Input with label"
                  label="Email Address"
                  type="email"
                />
                <Input
                  placeholder="Required field"
                  label="Required Field"
                  required
                />
                <Input
                  placeholder="Error state example"
                  label="Field with Error"
                  value={errorExample}
                  onChange={(e) => setErrorExample(e.target.value)}
                  error={errorExample === "" ? "This field is required" : ""}
                />
              </InputGroup>
            </ComponentSection>
          </ComponentGrid>
        </ContentSection>

        <ContentSection>
          <h2>Theme System</h2>
          <p>
            This starter includes a comprehensive theme system with centralized
            color tokens. Current theme: <strong>{theme}</strong>
          </p>

          <div style={{ marginBottom: "1rem" }}>
            <Button onClick={handleThemeToggle} variant="outline">
              Switch to {theme === "light" ? "Dark" : "Light"} Theme
            </Button>
          </div>

          <ThemeShowcase>
            <ColorSwatch $color="#3b82f6">Primary</ColorSwatch>
            <ColorSwatch $color="#6b7280">Secondary</ColorSwatch>
            <ColorSwatch $color="#ef4444">Error</ColorSwatch>
            <ColorSwatch $color="#28a745">Success</ColorSwatch>
            <ColorSwatch $color="#ffc107">Warning</ColorSwatch>
            <ColorSwatch $color="#17a2b8">Info</ColorSwatch>
          </ThemeShowcase>
        </ContentSection>

        <ContentSection>
          <h2>Features</h2>
          <FeatureList>
            <FeatureItem>
              <h3>🚀 Modern Stack</h3>
              <p>React 19, TypeScript, and Vite for fast development</p>
            </FeatureItem>
            <FeatureItem>
              <h3>🎨 Styled Components</h3>
              <p>CSS-in-JS with comprehensive theming support</p>
            </FeatureItem>
            <FeatureItem>
              <h3>🗃️ Redux Toolkit</h3>
              <p>State management with modern Redux patterns</p>
            </FeatureItem>
            <FeatureItem>
              <h3>📱 Responsive Design</h3>
              <p>Mobile-first design with flexible layouts</p>
            </FeatureItem>
            <FeatureItem>
              <h3>🌗 Theme System</h3>
              <p>Light/dark themes with centralized color tokens</p>
            </FeatureItem>
            <FeatureItem>
              <h3>⚡ TypeScript</h3>
              <p>Type safety and enhanced developer experience</p>
            </FeatureItem>
          </FeatureList>
        </ContentSection>

        <ContentSection>
          <h2>Get Started</h2>
          <p>
            This starter template provides a solid foundation for your React
            applications. Explore the code structure, modify the theme, and
            build amazing projects!
          </p>
        </ContentSection>
      </HomeContainer>
    </PageWrapper>
  );
};

export default Home;
