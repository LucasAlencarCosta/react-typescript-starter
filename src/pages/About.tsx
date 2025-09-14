import React from 'react';
import { PageWrapper, ContentSection } from '../components/shared';

const About: React.FC = () => {
  return (
    <PageWrapper>
      <h1>About Us</h1>
      <p>Learn more about our company and mission.</p>
      <ContentSection>
        <h2>Our Story</h2>
        <p>
          We are a team dedicated to creating amazing web applications
          using modern technologies like React, TypeScript, and Vite.
        </p>
        <h2>Our Mission</h2>
        <p>
          To provide high-quality software solutions that help businesses
          grow and succeed in the digital world.
        </p>
      </ContentSection>
    </PageWrapper>
  );
};

export default About;
