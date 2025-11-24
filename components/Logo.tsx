import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <img 
      src="https://i.postimg.cc/rmDGkt1Z/kirche-logo-removebg-preview.png" 
      alt="Ev. Freikirche Groß-Gerau Logo" 
      className={`object-contain bg-white p-1 ${className}`}
    />
  );
};

export default Logo;