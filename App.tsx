
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import React from 'react';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';
import CookieBanner from './components/CookieBanner';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-stone-50">
        <Topbar />
        <Navbar />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:id" element={<CategoryPage />} />
          </Routes>
        </div>
        
        <Footer />
        <StickyMobileCTA />
        <CookieBanner />
      </div>
    </Router>
  );
};

export default App;
