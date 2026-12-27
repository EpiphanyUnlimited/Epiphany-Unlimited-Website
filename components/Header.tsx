import React, { useEffect, useState } from 'react';
import AnimatedLogo from './AnimatedLogo';

const links = [
  { label: 'Services', id: 'services' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Our work', id: 'work' },
];

const pages = [
  { label: 'Products', id: 'products' },
  { label: 'About', id: 'about' },
] as const;

interface HeaderProps {
  /** Go to a section of the homepage, from any page. */
  onNavigate: (id: string) => void;
  /** Open one of the site's own pages. */
  onOpenPage: (page: 'about' | 'products') => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenPage, currentPage }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="ep-header">
      <div className="ep-wrap ep-header__bar">
        <a href="#top" onClick={go('top')} className="ep-brand" aria-label="Epiphany Unlimited, home">
          <AnimatedLogo className="h-10 w-10" />
          <span className="ep-brand__name">Epiphany <b>Unlimited</b></span>
        </a>
        <button
          type="button"
          className="ep-menu"
          aria-expanded={open}
          aria-controls="ep-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="ep-nav" className={`ep-nav${open ? ' is-open' : ''}`} aria-label="Main">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>{l.label}</a>
          ))}
          {pages.map(p => (
            <button key={p.id} type="button" aria-current={currentPage === p.id ? 'page' : undefined}
              onClick={() => { setOpen(false); onOpenPage(p.id); }}>{p.label}</button>
          ))}
          <a href="#contact" onClick={go('contact')} className="ep-btn ep-btn--small">Get a free story sample</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
