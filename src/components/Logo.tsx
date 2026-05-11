import React from "react";
import { cn } from "../lib/utils";

interface LogoProps {
  className?: string;
  theme?: "light" | "dark";
}

export function Logo({ className, theme = "dark" }: LogoProps) {
  // 'dark' theme means the background is dark, so text is white
  const textColor = theme === "dark" ? "#f1f5f9" : "#0f172a"; // slate-100 or slate-900
  const primaryColor = "#f97316"; // orange-500

  return (
    <svg 
      viewBox="0 0 340 95" 
      className={cn("h-full w-auto block", className)} 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Logo Mark */}
      <g transform="translate(15, 2)">
        {/* Orange Checkmark (Left Roof) */}
        <path 
          d="M 5 32 L 25 58 L 88 18 L 84 10 L 26 42 L 14 20 Z" 
          fill={primaryColor} 
        />
        
        {/* Right Roof */}
        <path 
          d="M 82 12 L 132 45 L 140 37 L 88 5 Z" 
          fill={textColor} 
        />
        
        {/* Chimney / small square dot */}
        <path d="M 72 22 L 80 22 L 80 32 L 72 32 Z" fill={textColor} />
      </g>

      {/* Main Text */}
      <text 
        x="80" 
        y="62" 
        fontFamily="'Space Grotesk', 'Inter', sans-serif" 
        fontWeight="800" 
        fontSize="56" 
        letterSpacing="-1.5"
      >
        <tspan fill={primaryColor}>INDI</tspan>
        <tspan fill={textColor}>ANA</tspan>
      </text>

      {/* Sub text */}
      <text 
        x="195" 
        y="80" 
        fontFamily="'Inter', sans-serif" 
        fontWeight="800" 
        fontSize="12" 
        letterSpacing="3.5" 
        textAnchor="middle" 
        fill={textColor}
      >
        ROOFING RESTORATION
      </text>
      
      {/* Single line underneath */}
      <path d="M 80 88 L 310 88" stroke={textColor} strokeWidth="1.5" />
    </svg>
  );
}
