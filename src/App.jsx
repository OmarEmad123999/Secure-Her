import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import SafetyHubPage from './pages/SafetyHubPage';
import InteractiveScenariosPage from './pages/InteractiveScenariosPage';
import WorkshopAcademyPage from './pages/WorkshopAcademyPage';
import GenericPage from './pages/GenericPage';
import AboutPage from './pages/AboutPage';
import { ThemeProvider } from './context/ThemeContext';
import './styles/index.css';

/* Workshop sub-pages — lazy loaded (not initial landing pages) */
const WorkshopCategoryPage = lazy(() => import('./pages/workshop/WorkshopCategoryPage'));
const CourseLandingPage     = lazy(() => import('./pages/workshop/CourseLandingPage'));
const CourseLessonPage      = lazy(() => import('./pages/workshop/CourseLessonPage'));
const CourseQuizPage        = lazy(() => import('./pages/workshop/CourseQuizPage'));
const CourseCompletionPage  = lazy(() => import('./pages/workshop/CourseCompletionPage'));
const CertificatePage       = lazy(() => import('./pages/workshop/CertificatePage'));

/* Secure Clips — video-heavy page, lazy loaded to reduce initial bundle */
const SecureClipsPage = lazy(() => import('./pages/SecureClipsPage'));

/**
 * App - Root component
 * Entry point for the React application
 */
function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/safety-hub" element={<SafetyHubPage />} />
          <Route path="/interactive-scenarios" element={<InteractiveScenariosPage />} />
          <Route path="/workshop-academy" element={<WorkshopAcademyPage />} />
          <Route path="/workshop-academy/category/:categorySlug" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading category…</div>}>
              <WorkshopCategoryPage />
            </Suspense>
          )} />
          <Route path="/workshop-academy/course/:courseSlug" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading course…</div>}>
              <CourseLandingPage />
            </Suspense>
          )} />
          <Route path="/workshop-academy/course/:courseSlug/lesson/:lessonId" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading lesson…</div>}>
              <CourseLessonPage />
            </Suspense>
          )} />
          <Route path="/workshop-academy/course/:courseSlug/lesson/:lessonId/quiz" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading quiz…</div>}>
              <CourseQuizPage />
            </Suspense>
          )} />
          <Route path="/workshop-academy/course/:courseSlug/completion" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading completion…</div>}>
              <CourseCompletionPage />
            </Suspense>
          )} />
          <Route path="/workshop-academy/certificate/:certificateId" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading certificate…</div>}>
              <CertificatePage />
            </Suspense>
          )} />
          <Route path="/secure-clips" element={(
            <Suspense fallback={<div className="suspense-fallback">Loading Secure Clips…</div>}>
              <SecureClipsPage />
            </Suspense>
          )} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
