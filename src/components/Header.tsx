import React from 'react';
import SustainablyYoursLogo from '../assets/Sustainably Yours _Logo white - 1.png';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#ff0000] shadow-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Left logo as button/link */}
        <a
          href="/"
          className="flex items-center"
          aria-label="Go to Featherlite homepage"
        >
          <img
            src="https://featherlitefurniture.com/wp-content/uploads/2022/12/Featherlite-PNG-Logo-1-1536x267.png"
            alt="Featherlite Logo"
            className="h-6 sm:h-8 w-auto mr-2"
            style={{ objectFit: 'contain' }}
          />
        </a>

        {/* Right logo as button/link */}
        <a
          href="https://sustainablyyours.me/"
          className="flex items-center"
          aria-label="Go to Sustainably Yours page"
        >
          <img
            src={SustainablyYoursLogo}
            alt="Sustainably Yours Logo"
            className="h-6 sm:h-8 w-auto ml-2"
            style={{ objectFit: 'contain' }}
          />
        </a>
      </div>
    </header>
  );
};

export default Header;
