import React, { useEffect, useState } from 'react';
import AnimatedLogo from './AnimatedLogo';

const links = [
  { label: 'Services', id: 'services' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Our work', id: 'work' },
  { label: 'About', id: 'about' },
];

interface HeaderProps {
  /** Go to a section of the homepage, from any page. */
  onNavigate: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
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
          <a href="#contact" onClick={go('contact')} className="ep-btn ep-btn--small">Get a free story sample</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
