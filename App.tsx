import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import ThankYou from './components/ThankYou';
import About from './components/About';
import Products from './components/Products';
import ParallaxBackground from './components/ParallaxBackground';
import LegalOverlay from './components/LegalOverlay';

type Page = 'home' | 'about' | 'products';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [target, setTarget] = useState<string | null>(null);
  const [showThankYou, setShowThankYou] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const openPage = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const goToSection = (id: string) => {
    setCurrentPage('home');
    setTarget(id);
  };

  // Scroll once the homepage is on screen, so this also works from the other pages.
  useEffect(() => {
    if (!target || currentPage !== 'home') return;
    document.getElementById(target)?.scrollIntoView();
    setTarget(null);
  }, [target, currentPage]);

  // Reveal-on-scroll, used by the About and Products pages
  useEffect(() => {
    if (currentPage === 'home') return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  return (
    <div className="relative min-h-screen text-white">
      {showThankYou && <ThankYou onClose={() => setShowThankYou(false)} />}
      {legalType && <LegalOverlay type={legalType} onClose={() => setLegalType(null)} />}

      <Header onNavigate={goToSection} />

      {currentPage === 'home' ? (
        <Home
          onNavigate={goToSection}
          onAboutClick={() => openPage('about')}
          onProductsClick={() => openPage('products')}
        />
      ) : (
        <>
          <ParallaxBackground />
          {currentPage === 'about'
            ? <About onBack={() => openPage('home')} />
            : <Products onBack={() => openPage('home')} />}
        </>
      )}

      <Footer
        onLegalClick={setLegalType}
        onThankYouClick={() => setShowThankYou(true)}
        onProductsClick={() => openPage('products')}
      />
    </div>
  );
};

export default App;
