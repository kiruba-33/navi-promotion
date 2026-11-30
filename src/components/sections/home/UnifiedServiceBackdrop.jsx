import React from "react";

/**
 * Unified abstract line-art backdrop blending Digital Marketing, Development,
 * and Branding Kit motifs into one connected ecosystem over `#F1F5F9` surfaces.
 */
export default function UnifiedServiceBackdrop({ flip = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full ${flip ? "-scale-x-100" : ""}`}
      >
        {/* Dominant Blue (#00488E) Ecosystem Layer (~22% visibility) */}
        <g opacity="0.22">
          {/* Continuous Ecosystem Spline Connecting Marketing -> Development -> Branding */}
          <path
            d="M-30 500 C 170 430, 270 250, 470 230 C 670 210, 760 350, 960 260 C 1140 180, 1280 280, 1470 190"
            stroke="#00488E"
            strokeWidth="1.9"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />

          {/* =======================================================
              LEFT EDGE: DIGITAL MARKETING (Analytics, Target, Network)
             ======================================================= */}
          <g stroke="#00488E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Analytics Axis & Growth Curve */}
            <path d="M64 560 H292" strokeOpacity="0.75" />
            <path d="M64 405 V560" strokeOpacity="0.75" />
            <path d="M92 526 L144 486 L194 502 L264 422" strokeWidth="2.2" />
            <path d="M242 422 H264 V444" strokeWidth="2.2" />

            {/* Bar Metrics */}
            <rect x="94" y="532" width="18" height="28" rx="3" strokeOpacity="0.85" />
            <rect x="134" y="512" width="18" height="48" rx="3" strokeOpacity="0.85" />
            <rect x="174" y="520" width="18" height="40" rx="3" strokeOpacity="0.85" />
            <rect x="214" y="480" width="18" height="80" rx="3" strokeOpacity="0.85" />

            {/* Concentric Target Rings (Safe Upper-Left Zone) */}
            <circle cx="152" cy="186" r="66" strokeOpacity="0.75" />
            <circle cx="152" cy="186" r="41" strokeOpacity="0.9" />
            <circle cx="152" cy="186" r="16" strokeWidth="2.2" />

            {/* Connected Network Spokes */}
            <path d="M200 232 L292 294" strokeOpacity="0.85" />
            <path d="M292 294 L382 252" strokeOpacity="0.7" />
            <circle cx="292" cy="294" r="5.5" />
            <circle cx="382" cy="252" r="4.5" />
          </g>

          {/* =======================================================
              UPPER / CENTER-RIGHT BRIDGE: DEVELOPMENT (Browser, Code)
             ======================================================= */}
          <g stroke="#00488E" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round">
            {/* Minimal Browser Interface Wireframe */}
            <rect x="910" y="108" width="220" height="138" rx="10" strokeOpacity="0.85" />
            <path d="M910 140 H1130" strokeOpacity="0.75" />
            <circle cx="928" cy="124" r="3" />
            <circle cx="942" cy="124" r="3" />
            <circle cx="956" cy="124" r="3" />

            {/* Code Brackets < / > */}
            <path d="M976 174 L954 193 L976 212" strokeWidth="2.2" />
            <path d="M1066 174 L1088 193 L1066 212" strokeWidth="2.2" />
            <path d="M1030 168 L1010 218" strokeWidth="2.2" />

            {/* Modular Architecture Nodes */}
            <rect x="630" y="122" width="58" height="34" rx="6" strokeOpacity="0.75" />
            <rect x="724" y="122" width="58" height="34" rx="6" strokeOpacity="0.75" />
            <path d="M688 139 H724" strokeOpacity="0.75" />
            <path d="M782 139 H910" strokeOpacity="0.65" strokeDasharray="5 5" />
          </g>

          {/* =======================================================
              RIGHT EDGE: BRANDING KIT (Pen Bezier, Type, Geometry)
             ======================================================= */}
          <g stroke="#00488E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Pen-Tool Bezier Curve & Control Handles */}
            <path d="M1142 545 C 1192 405, 1312 405, 1372 525" strokeWidth="2.2" />
            <path d="M1142 545 L1202 396" strokeOpacity="0.75" />
            <path d="M1372 525 L1312 386" strokeOpacity="0.75" />
            <rect x="1136" y="539" width="12" height="12" rx="2.5" />
            <rect x="1366" y="519" width="12" height="12" rx="2.5" />
            <circle cx="1202" cy="396" r="4.5" />
            <circle cx="1312" cy="386" r="4.5" />

            {/* Minimal Pen Nib Geometry */}
            <path d="M1257 328 L1286 382 L1257 404 L1228 382 Z" strokeWidth="2.1" />
            <path d="M1257 328 V368" strokeOpacity="0.85" />

            {/* Typographic Guides & Brand Geometry */}
            <path d="M1152 592 H1382" strokeOpacity="0.65" />
            <path d="M1152 620 H1382" strokeOpacity="0.5" strokeDasharray="5 5" />
            <circle cx="1328" cy="248" r="54" strokeOpacity="0.75" />
            <rect
              x="1289"
              y="209"
              width="78"
              height="78"
              rx="14"
              strokeOpacity="0.65"
              transform="rotate(15 1328 248)"
            />
          </g>
        </g>

        {/* Selective Yellow (#F7A800) Highlights (~30% visibility) */}
        <g opacity="0.30">
          <circle cx="152" cy="186" r="6" fill="#F7A800" />
          <circle cx="264" cy="422" r="5.5" fill="#F7A800" />
          <circle cx="910" cy="176" r="5" fill="#F7A800" />
          <circle cx="1257" cy="372" r="5" fill="#F7A800" />
          <circle cx="1328" cy="248" r="5.5" fill="#F7A800" />
        </g>
      </svg>
    </div>
  );
}
