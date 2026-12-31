import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import { Header } from './components/Header';
import { AnnouncementStrip } from './components/AnnouncementStrip';
import { HeroCarousel } from './components/HeroCarousel';
import { NoticesAndDeadlines } from './components/NoticesAndDeadlines';
import { AboutConference } from './components/AboutConference';
import { TracksSection } from './components/TracksSection';
import { CommitteeSection } from './components/CommitteeSection';
import { RegistrationAndFees } from './components/RegistrationAndFees';
import { PartnerStrip } from './components/PartnerStrip';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { AdminPortal } from './components/AdminPortal';

const HomePage: React.FC = () => (
  <main>
    <HeroCarousel />
    <NoticesAndDeadlines />
    <AboutConference />
    <TracksSection />
    <CommitteeSection />
    <RegistrationAndFees />
    <PartnerStrip />
  </main>
);

export const App: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <PortalProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white text-slate-800">
          <Header onOpenSearch={() => setSearchOpen(true)} />
          <AnnouncementStrip />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminPortal />} />
            </Routes>
          </div>
          <Footer />
          <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
        </div>
      </BrowserRouter>
    </PortalProvider>
  );
};

export default App;
