
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-800 text-neutral-300 mt-auto">
      <div className="container mx-auto px-4 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Gemini Job Portal. All rights reserved.</p>
        <p className="text-sm text-neutral-400 mt-1">Empowering careers with AI.</p>
      </div>
    </footer>
  );
};

export default Footer;
