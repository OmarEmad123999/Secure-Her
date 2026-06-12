import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import SafetyHubSection from '../components/sections/SafetyHubSection';
import ScenariosSection from '../components/sections/ScenariosSection';
import WorkshopSection from '../components/sections/WorkshopSection';
import SecureClipsSection from '../components/sections/SecureClipsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ResourcesSection from '../components/sections/ResourcesSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <SafetyHubSection />
      <ScenariosSection />
      <WorkshopSection />
      <SecureClipsSection />
      <TestimonialsSection />
      <ResourcesSection />
    </>
  );
}

export default HomePage;
