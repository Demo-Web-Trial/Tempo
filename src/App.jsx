import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Preloader from './components/Preloader';
import AnimatedBackground from './components/AnimatedBackground';
import SocialSidebar from './components/SocialSidebar';
import SupportBot from './components/SupportBot';
import './index.css';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const PropFirmsPage = lazy(() => import('./pages/PropFirmsPage'));
const GiveawayPage = lazy(() => import('./pages/GiveawayPage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const IndicatorPage = lazy(() => import('./pages/IndicatorPage'));

function App() {
  return (
    <Router>
      <div className="app-container">
        <Preloader />
        <AnimatedBackground />
        <SocialSidebar />
        <SupportBot />
        <Suspense fallback={<Preloader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/indicator" element={<IndicatorPage />} />
            <Route path="/prop-firms" element={<PropFirmsPage />} />
            <Route path="/giveaway" element={<GiveawayPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
