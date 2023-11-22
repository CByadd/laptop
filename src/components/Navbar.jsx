// GlassNavbar.js
import React, { useState, useEffect } from 'react';


const GlassNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar ${isScrolled ? 'hidden' : ''}`}
    >
      {/* Your navbar content goes here */}
      <div className="container mx-auto p-4">
        <h1 className="text-white text-lg font-bold">Your Logo</h1>
        {/* Add more navbar items as needed */}
      </div>
    </nav>
  );
};

export default GlassNavbar;
