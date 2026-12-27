import React, { useState } from 'react';

/** Original drawing of a small shop, shown in color or as line art. */
const Shop: React.FC<{ line?: boolean }> = ({ line }) => (
  <svg viewBox="0 0 400 300" className={line ? 'shop shop--line' : 'shop'} aria-hidden="true">
    <rect width="400" height="300" fill="#a9d3f5" />
    <circle cx="338" cy="52" r="24" fill="#ffd36b" />
    <path d="M30 70q8-22 30-14 12-18 32-4 20 0 18 18z" fill="#fff" />
    <rect y="250" width="400" height="50" fill="#c9bda9" />
    <rect x="70" y="92" width="230" height="160" fill="#c65b4b" />
    <rect x="60" y="78" width="250" height="16" rx="3" fill="#8d3c33" />
    <rect x="118" y="100" width="134" height="26" rx="4" fill="#fff3d6" />
    <path d="M139 113h92" stroke="#8d3c33" strokeWidth="5" strokeLinecap="round" strokeDasharray="16 9" fill="none" />
    <rect x="86" y="162" width="106" height="66" fill="#fbe6a6" />
    <path d="M96 228v-10h26v10zM132 228v-18h22v18zM164 228v-12h20v12z" fill="#b87333" />
    <path d="M100 218q9-14 18 0zM134 210q9-14 18 0zM165 216q9-12 18 0z" fill="#e0a458" />
    <rect x="222" y="160" width="56" height="92" fill="#2e5d7d" />
    <rect x="231" y="170" width="38" height="42" fill="#cfe8f7" />
    <circle cx="268" cy="222" r="3.5" fill="#ffd36b" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
      <path key={i} d={`M${74 + i * 28} 132h28v18q-14 14-28 0z`} fill={i % 2 ? '#fff' : '#2f8f83'} />
    ))}
    <path d="M330 252v-44" stroke="#7a5230" strokeWidth="8" fill="none" />
    <circle cx="330" cy="186" r="30" fill="#4d9a55" />
    <path d="M22 252l6-32h26l6 32z" fill="#a4623a" />
    <circle cx="30" cy="210" r="11" fill="#e86f8c" /><circle cx="50" cy="208" r="12" fill="#f29ab0" /><circle cx="41" cy="196" r="11" fill="#e86f8c" />
  </svg>
);

const ShopScene: React.FC = () => {
  const [pos, setPos] = useState(50);
  return (
    <div className="ep-compare" style={{ '--pos': `${pos}%` } as React.CSSProperties}>
      <Shop />
      <div className="ep-compare__top"><Shop line /></div>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={e => setPos(Number(e.target.value))}
        aria-label="Slide between the picture and the coloring page"
      />
    </div>
  );
};

export default ShopScene;
