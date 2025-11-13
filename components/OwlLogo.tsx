"use client";

export default function OwlLogo({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Owl body */}
      <path
        d="M100 60 C50 60, 30 100, 30 140 C30 200, 60 230, 100 230 C140 230, 170 200, 170 140 C170 100, 150 60, 100 60"
        fill="url(#owlGradient)"
        stroke="#4DD0E1"
        strokeWidth="2"
        className="drop-shadow-lg"
      />

      {/* Owl head/ears */}
      <path
        d="M60 60 L50 30 L70 50 M140 60 L150 30 L130 50"
        stroke="#4DD0E1"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes */}
      <circle cx="75" cy="90" r="20" fill="#1E3A5F" stroke="#4DD0E1" strokeWidth="2" />
      <circle cx="125" cy="90" r="20" fill="#1E3A5F" stroke="#4DD0E1" strokeWidth="2" />

      {/* Eye pupils */}
      <circle cx="75" cy="90" r="12" fill="#FFD700" className="animate-pulse-slow" />
      <circle cx="125" cy="90" r="12" fill="#FFD700" className="animate-pulse-slow" />

      {/* Inner pupils */}
      <circle cx="78" cy="88" r="6" fill="#000000" />
      <circle cx="128" cy="88" r="6" fill="#000000" />

      {/* Beak */}
      <path
        d="M100 100 L90 115 L100 120 L110 115 Z"
        fill="#FFC107"
        stroke="#FFD700"
        strokeWidth="1"
      />

      {/* Wing details */}
      <path
        d="M50 120 C50 120, 40 140, 50 160 M150 120 C150 120, 160 140, 150 160"
        stroke="#4DD0E1"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />

      {/* Feather details */}
      <path
        d="M70 140 L70 160 M80 145 L80 165 M90 145 L90 165 M100 145 L100 165 M110 145 L110 165 M120 145 L120 165 M130 140 L130 160"
        stroke="#4DD0E1"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Network nodes around the owl */}
      <circle cx="30" cy="50" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />
      <circle cx="170" cy="50" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />
      <circle cx="20" cy="140" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />
      <circle cx="180" cy="140" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />
      <circle cx="60" cy="200" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />
      <circle cx="140" cy="200" r="3" fill="#4DD0E1" opacity="0.6" className="animate-pulse" />

      {/* Connecting lines */}
      <path
        d="M30 50 L60 60 M170 50 L140 60 M20 140 L30 140 M180 140 L170 140"
        stroke="#4DD0E1"
        strokeWidth="1"
        opacity="0.2"
      />

      <defs>
        <linearGradient id="owlGradient" x1="100" y1="60" x2="100" y2="230">
          <stop offset="0%" stopColor="#1E3A5F" />
          <stop offset="100%" stopColor="#0A0F1C" />
        </linearGradient>
      </defs>
    </svg>
  );
}