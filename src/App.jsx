import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import SafetyHubPage from './pages/SafetyHubPage';
import InteractiveScenariosPage from './pages/InteractiveScenariosPage';
import WorkshopAcademyPage from './pages/WorkshopAcademyPage';
import GenericPage from './pages/GenericPage';
import './styles/index.css';

/**
 * App - Root component
 * Entry point for the React application
 */
function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/safety-hub" element={<SafetyHubPage />} />
          <Route path="/interactive-scenarios" element={<InteractiveScenariosPage />} />
          <Route path="/workshop-academy" element={<WorkshopAcademyPage />} />
          <Route
            path="/secure-clips"
            element={(
              <GenericPage
                title="Secure Clips"
                subtitle="Watch brief guides focused on safe online behavior and healthy digital habits."
                description="Short, friendly videos designed to make safety feel accessible and easy to remember."
                ctaText="View clips"
                ctaTo="/secure-clips"
              />
            )}
          />
          <Route
            path="/about"
            element={(
              <GenericPage
                title="About Us"
                subtitle="Secure Her supports teenage girls with caring safety education and digital empowerment."
                description="Our mission is to create a welcoming space where learning confidence, privacy, and resilience is always within reach."
                ctaText="Learn more"
                ctaTo="/about"
              />
            )}
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;
