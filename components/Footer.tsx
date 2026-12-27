import React from 'react';

interface FooterProps {
  onLegalClick: (type: 'privacy' | 'terms') => void;
  onThankYouClick: () => void;
  onProductsClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onLegalClick, onThankYouClick, onProductsClick }) => (
  <footer className="ep-footer">
    <div className="ep-wrap ep-footer__row">
      <p>
        © 2026 Epiphany Unlimited, Inc.<br />
        <a href="mailto:info@epiphanyunltd.com">info@epiphanyunltd.com</a>
      </p>
      <ul>
        <li><button type="button" onClick={onProductsClick}>Products</button></li>
        <li><button type="button" onClick={onThankYouClick}>Gratitude</button></li>
        <li><button type="button" onClick={() => onLegalClick('privacy')}>Privacy</button></li>
        <li><button type="button" onClick={() => onLegalClick('terms')}>Terms</button></li>
      </ul>
    </div>
  </footer>
);

export default Footer;
