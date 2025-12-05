import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Step1Business from './pages/Step1Business';
import Step2Verification from './pages/Step2Verification';
import Step3Payment from './pages/Step3Payment';
import Success from './pages/Success';
import { OnboardingProvider } from './context/OnboardingContext';

function App() {
  return (
    <OnboardingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/step-1" replace />} />
            <Route path="step-1" element={<Step1Business />} />
            <Route path="step-2" element={<Step2Verification />} />
            <Route path="step-3" element={<Step3Payment />} />
            <Route path="success" element={<Success />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </OnboardingProvider>
  );
}

export default App;
