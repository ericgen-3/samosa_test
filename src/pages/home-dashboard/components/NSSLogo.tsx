import { useState, useEffect } from 'react';

interface JustSamosaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const JustSamosaLogo = ({ size = 'md', className = '' }: JustSamosaLogoProps) => {
  const [rotation, setRotation] = useState(0);

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
  };

  const textSizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  };

  const subtextSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  // Continuous rotation animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 20); // Smooth 360° rotation every 7.2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Spinning Samosa Triangle Logo */}
      <div className="relative">
        <svg
          className={`${sizeClasses[size]} transition-transform duration-base`}
          style={{ transform: `rotate(${rotation}deg)` }}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Golden Triangle (Samosa Shell) */}
          <path
            d="M100 20 L170 160 L30 160 Z"
            fill="#D4A574"
            stroke="#8B6F47"
            strokeWidth="4"
            className="transition-colors duration-base"
          />
          
          {/* Inner Filling Pattern */}
          <path
            d="M100 50 L150 140 L50 140 Z"
            fill="#C19A6B"
            opacity="0.6"
          />
          
          {/* Texture Lines (Crispy Pattern) */}
          <path
            d="M80 90 L120 90"
            stroke="#8B6F47"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M70 110 L130 110"
            stroke="#8B6F47"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M60 130 L140 130"
            stroke="#8B6F47"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Kenyan Flag Colors Accent (Top Corner) */}
          <circle cx="100" cy="35" r="8" fill="#006400" />
          <circle cx="100" cy="35" r="5" fill="#FFFFFF" />
          <circle cx="100" cy="35" r="3" fill="#BB0000" />
        </svg>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col items-center gap-1">
        <h1 className={`${textSizeClasses[size]} font-bold text-foreground tracking-tight`}>
          Just Samosa
        </h1>
        <p className={`${subtextSizeClasses[size]} text-muted-foreground uppercase tracking-wide`}>
          Zurich • Kenyan Authentic
        </p>
      </div>
    </div>
  );
};

export default JustSamosaLogo;