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

  return (
    <div className="relative min-h-screen text-white">
      {showThankYou && <ThankYou onClose={() => setShowThankYou(false)} />}
      {legalType && <LegalOverlay type={legalType} onClose={() => setLegalType(null)} />}

      <ParallaxBackground />
      <Header onNavigate={goToSection} onOpenPage={openPage} currentPage={currentPage} />

      {currentPage === 'home' ? (
        <Home
          onNavigate={goToSection}
          onAboutClick={() => openPage('about')}
          onProductsClick={() => openPage('products')}
        />
      ) : (
        currentPage === 'about'
          ? <About onNavigate={goToSection} onProductsClick={() => openPage('products')} />
          : <Products onNavigate={goToSection} />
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
