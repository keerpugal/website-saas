import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textColor?: string;
}

export default function Logo({ className = "h-10 w-auto", showText = true, textColor = "#862B88" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative h-full aspect-square">
        <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-sm">
          {/* Segments - Orange, Blue, Purple */}
          {/* Top Left: Orange */}
          <path d="M 50 50 L 50 0 A 50 50 0 0 0 6.7 75 Z" fill="#E89D2B" />
          {/* Top Right: Blue */}
          <path d="M 50 50 L 93.3 75 A 50 50 0 0 0 50 0 Z" fill="#58A6DF" />
          {/* Bottom: Purple */}
          <path d="M 50 50 L 6.7 75 A 50 50 0 0 0 93.3 75 Z" fill="#862B88" />
          
          {/* White Center with Pin */}
          <circle cx="50" cy="50" r="22" fill="white" />
          <path d="M 50 82 L 36 66 L 64 66 Z" fill="white" />
        </svg>
      </div>
      {showText && (
        <span 
          className="font-display text-xl font-black tracking-tighter sm:text-2xl uppercase"
          style={{ color: textColor }}
        >
          OASYS PAY
        </span>
      )}
    </div>
  );
}
