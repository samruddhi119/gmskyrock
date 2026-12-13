import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

  return (
    <BrowserRouter basename="/gmskyrock">
      <div className="flex min-h-screen flex-col bg-white text-charcoal">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  preselectedService={preselectedService}
                  onEnquireService={setPreselectedService}
                />
              }
            />
            <Route
              path="/services"
              element={<ServicesPage onEnquireService={setPreselectedService} />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/projects"
              element={<ProjectsPage onEnquireService={setPreselectedService} />}
            />
            <Route
              path="/contact"
              element={<ContactPage preselectedService={preselectedService} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}
