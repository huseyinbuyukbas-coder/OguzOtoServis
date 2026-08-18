import React, { useState } from 'react';

// Single component providing a visual illustration of the exact same vehicle panel:
// Before (damaged, scratched, dented) vs After (restored, mirror finish, showroom glossy paint)
export const BeforeAfterCarCanvas: React.FC<{
  type?: 'quarter-panel' | 'door' | 'bumper' | 'hood';
  isBefore: boolean;
  className?: string;
}> = ({ type = 'quarter-panel', isBefore, className = '' }) => {
  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0A0D14] flex items-center justify-center ${className}`}>
      {/* Dynamic Car Body Silhouette */}
      <svg
        viewBox="0 0 800 480"
        className="w-full h-full object-cover select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Base Metallic Car Paint Gradient */}
          <linearGradient id="carPaintRestored" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="35%" stopColor="#334155" />
            <stop offset="70%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Damaged Surface Gradients & Filters */}
          <linearGradient id="carPaintDamaged" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2430" />
            <stop offset="40%" stopColor="#252c3b" />
            <stop offset="75%" stopColor="#131722" />
            <stop offset="100%" stopColor="#0a0d13" />
          </linearGradient>

          {/* Gloss & High Light Reflections (Restored) */}
          <linearGradient id="glossHighlight" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="25%" stopColor="#93c5fd" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Ceramic Polish Reflection Flare */}
          <radialGradient id="specularGlow" cx="60%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#60a5fa" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
          </radialGradient>

          {/* Scratches Pattern for Damaged state */}
          <pattern id="deepScratches" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
            <line x1="10" y1="15" x2="90" y2="40" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.85" />
            <line x1="20" y1="20" x2="85" y2="45" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.9" />
            <line x1="15" y1="70" x2="105" y2="95" stroke="#f1f5f9" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.75" />
            <line x1="40" y1="50" x2="70" y2="58" stroke="#cbd5e1" strokeWidth="1.5" strokeOpacity="0.8" />
          </pattern>
        </defs>

        {/* Workshop Lighting Backdrop */}
        <rect width="800" height="480" fill="#0c0f17" />
        {/* Overhead Studio Light Grids */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          <line x1="100" y1="0" x2="100" y2="480" />
          <line x1="250" y1="0" x2="250" y2="480" />
          <line x1="400" y1="0" x2="400" y2="480" />
          <line x1="550" y1="0" x2="550" y2="480" />
          <line x1="700" y1="0" x2="700" y2="480" />
        </g>

        {/* The Exact Same Car Fender / Quarter Panel Silhouette */}
        <g id="car-panel-body">
          {/* Main Fender & Door Body Plate */}
          <path
            d="M 60,340 C 90,260 170,180 290,170 C 440,160 590,190 740,240 L 740,430 C 600,440 450,440 300,430 C 180,420 100,410 60,340 Z"
            fill={isBefore ? "url(#carPaintDamaged)" : "url(#carPaintRestored)"}
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Upper Body Character Swage Line */}
          <path
            d="M 60,340 C 150,250 300,180 500,195 C 620,205 700,235 740,240"
            fill="none"
            stroke={isBefore ? "#475569" : "#93c5fd"}
            strokeWidth={isBefore ? "2" : "3.5"}
            strokeOpacity={isBefore ? "0.6" : "0.95"}
          />

          {/* Wheel Arch Flare */}
          <path
            d="M 120,430 C 120,330 220,250 340,250 C 440,250 510,320 530,430"
            fill="none"
            stroke={isBefore ? "#334155" : "#64748b"}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Deep Wheel Arch Shadow */}
          <path
            d="M 135,430 C 135,345 230,270 340,270 C 430,270 495,335 515,430 Z"
            fill="#05080f"
          />

          {/* Wheel Rim Section preview */}
          <circle cx="335" cy="430" r="120" fill="#111827" stroke="#374151" strokeWidth="6" />
          <circle cx="335" cy="430" r="55" fill="#1f2937" stroke={isBefore ? "#4b5563" : "#e2e8f0"} strokeWidth="4" />

          {/* CONDITION: DAMAGED STATE (Dents, Deformations, Primer Exposure, Scratches) */}
          {isBefore && (
            <g id="damage-layers">
              {/* Crushed / Dented Deep Shadow Area on Front Fender Curve */}
              <path
                d="M 220,210 C 270,200 360,225 390,265 C 380,310 290,325 235,290 C 205,265 200,230 220,210 Z"
                fill="#0a0e17"
                opacity="0.88"
              />

              {/* Creased Metal Buckle Line */}
              <path
                d="M 230,215 Q 310,270 375,255"
                fill="none"
                stroke="#000000"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d="M 233,218 Q 312,272 372,257"
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Raw Metal / Primer White Scrapes */}
              <path
                d="M 250,230 C 290,245 330,240 370,275 C 350,285 300,275 260,260 Z"
                fill="#e2e8f0"
                opacity="0.9"
              />
              {/* Rust / Undercoat tone */}
              <path
                d="M 265,240 C 285,248 310,248 340,268"
                fill="none"
                stroke="#b45309"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.85"
              />

              {/* Spread Scratches and Swirl Marks */}
              <rect x="180" y="190" width="260" height="150" fill="url(#deepScratches)" opacity="0.95" />

              {/* Damaged Indicator Pin */}
              <g transform="translate(300, 245)">
                <circle cx="0" cy="0" r="22" fill="#E50914" fillOpacity="0.2" />
                <circle cx="0" cy="0" r="14" fill="#E50914" />
                <text x="0" y="4" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">!</text>
              </g>
            </g>
          )}

          {/* CONDITION: RESTORED STATE (High Gloss, Fırın Boya Mirror Reflection, Clean Lines) */}
          {!isBefore && (
            <g id="restored-layers">
              {/* Mirror High-Gloss Specular Flare Over Restored Panel */}
              <path
                d="M 60,340 C 90,260 170,180 290,170 C 440,160 590,190 740,240 L 740,320 C 580,260 400,230 200,260 Z"
                fill="url(#glossHighlight)"
                opacity="0.85"
              />

              {/* Crisp Studio Light Tube Reflection on Clear Coat */}
              <path
                d="M 120,270 C 260,195 440,190 680,245"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d="M 140,285 C 270,212 430,208 650,260"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.75"
              />

              {/* Sparkle Glint at High Crest */}
              <g transform="translate(350, 210)">
                <circle cx="0" cy="0" r="30" fill="url(#specularGlow)" />
                <path d="M -15,0 L 15,0 M 0,-15 L 0,15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="3" fill="#ffffff" />
              </g>
              <g transform="translate(560, 235)">
                <circle cx="0" cy="0" r="20" fill="url(#specularGlow)" />
                <path d="M -10,0 L 10,0 M 0,-10 L 0,10" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Restored Checkmark Badge */}
              <g transform="translate(350, 280)">
                <rect x="-45" y="-12" width="90" height="24" rx="2" fill="#0F172A" stroke="#25D366" strokeWidth="1.5" />
                <text x="0" y="4" fill="#25D366" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">FIRIN BOYA %100</text>
              </g>
            </g>
          )}
        </g>

        {/* Technical Grid Overlay Coordinates in Corner */}
        <text x="30" y="40" fill="#64748b" fontSize="11" fontFamily="monospace" fontWeight="bold">
          {isBefore ? "STATUS: [HASARLI_SAC_DEFORMASYON]" : "STATUS: [FIRINLANMIS_ORIJINAL_RENK]"}
        </text>
        <text x="30" y="58" fill="#475569" fontSize="9" fontFamily="monospace">
          OĞUZ OTO SERVİS • BAHÇELİEVLER ATÖLYE TEST PANELİ
        </text>
      </svg>
    </div>
  );
};
