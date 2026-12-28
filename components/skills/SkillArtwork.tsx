import { CodeXml, PenTool, Search, ShieldCheck } from "lucide-react";

// A stack of guides. The horizontal plane is shared by the grid, traces and pages.
export function SkillArtwork() {
  return (
    <svg className="skill-art" viewBox="0 0 560 400" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="guide-grid" width="90" height="48" patternUnits="userSpaceOnUse" x="10" y="7">
          <path d="M0 0 90 48M0 48 90 0" stroke="#688eda" strokeOpacity=".23" strokeWidth=".8" />
        </pattern>
        <radialGradient id="guide-mask">
          <stop offset=".24" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="guide-fade"><ellipse cx="280" cy="200" rx="350" ry="208" fill="url(#guide-mask)" /></mask>
        <linearGradient id="guide-surface" x1="0" y1="0" x2=".84" y2="1">
          <stop stopColor="#80d7ff" /><stop offset=".36" stopColor="#418fff" />
          <stop offset=".75" stopColor="#1461f2" /><stop offset="1" stopColor="#1746ce" />
        </linearGradient>
        <linearGradient id="guide-edge">
          <stop stopColor="#457ff7" /><stop offset=".04" stopColor="#175bdd" />
          <stop offset=".45" stopColor="#0f47e2" /><stop offset=".5" stopColor="#508eff" />
          <stop offset=".57" stopColor="#0c3fc6" /><stop offset=".94" stopColor="#1034ba" /><stop offset="1" stopColor="#205fe8" />
        </linearGradient>
        <linearGradient id="guide-page" x1="0" y1="0" x2=".65" y2="1">
          <stop stopColor="#f7fdff" /><stop offset=".65" stopColor="#c1d7ff" /><stop offset="1" stopColor="#f8fcff" />
        </linearGradient>
        <linearGradient id="guide-rim">
          <stop stopColor="#ddeeff" /><stop offset=".42" stopColor="#91bcff" />
          <stop offset=".5" stopColor="#f9ffff" /><stop offset=".6" stopColor="#6798ee" /><stop offset="1" stopColor="#b1d4ff" />
        </linearGradient>
        <linearGradient id="guide-icon" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#f1f6ff" />
        </linearGradient>
        <filter id="guide-glow" x="-60%" y="-150%" width="220%" height="400%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="guide-depth" x="-40%" y="-60%" width="180%" height="240%">
          <feDropShadow dx="0" dy="17" stdDeviation="12" floodColor="#1847b9" floodOpacity=".28" />
        </filter>
        <filter id="guide-float" x="-60%" y="-60%" width="220%" height="240%">
          <feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#345fb9" floodOpacity=".19" />
          <feDropShadow dx="0" dy="2" stdDeviation="1" floodColor="#5786cf" floodOpacity=".1" />
        </filter>
        <path id="guide-face" d="M256 55 Q280 42 304 55 L424 119 Q450 133 424 147 L304 211 Q280 224 256 211 L136 147 Q110 133 136 119Z" />
        <path id="guide-side" d="M123 133V150 Q123 157 136 164 L256 228 Q280 241 304 228 L424 164 Q437 157 437 150V133Z" />
        <g id="guide-sheet">
          <use href="#guide-side" fill="url(#guide-rim)" stroke="#8cb7ff" />
          <use href="#guide-face" fill="url(#guide-page)" stroke="#fff" strokeWidth="2" />
        </g>
      </defs>
      <path d="M-120 0H680V400H-120Z" fill="url(#guide-grid)" mask="url(#guide-fade)" />
      <g stroke="#6495ef" strokeWidth="1.35" strokeDasharray="4 5" strokeLinecap="round">
        <path d="M92 115V165L190 217M456 86 382 125M84 279 171 233M462 277 397 242" />
        <path d="M188 292 263 332 Q280 341 297 332L384 286" />
      </g>
      <g fill="#629df9" stroke="#f6fbff" strokeWidth="2">
        <circle cx="92" cy="165" r="4.5" /><circle cx="280" cy="336" r="4.5" />
        <circle cx="400" cy="116" r="4.5" /><circle cx="122" cy="259" r="4.5" />
      </g>
      <ellipse cx="282" cy="269" rx="119" ry="43" fill="#2c68e1" opacity=".27" filter="url(#guide-glow)" />
      <g transform="translate(0 90)" filter="url(#guide-depth)"><use href="#guide-sheet" /></g>
      <g transform="translate(0 45)" filter="url(#guide-depth)"><use href="#guide-sheet" /></g>
      <g filter="url(#guide-depth)">
        <use href="#guide-side" fill="url(#guide-edge)" />
        <use href="#guide-face" fill="url(#guide-surface)" stroke="#9cdcff" strokeWidth="1.5" />
        <use href="#guide-face" transform="translate(21 10) scale(.925)" stroke="#d3ecff" strokeOpacity=".38" />
        <path d="M275 86C281 114 296 124 338 131C296 138 281 148 275 176C268 148 253 138 211 131C253 124 268 114 275 86Z" fill="white" />
        <path d="M323 85Q325 101 347 103Q325 106 323 121Q320 106 299 103Q320 101 323 85Z" fill="#d7fbff" />
      </g>
      {[
        { x: 91, y: 98, angle: -9, Icon: Search, color: "#2968e6" },
        { x: 465, y: 83, angle: 9, Icon: CodeXml, color: "#6741d9" },
        { x: 86, y: 278, angle: 7, Icon: PenTool, color: "#a14ec3" },
        { x: 465, y: 280, angle: -8, Icon: ShieldCheck, color: "#018c88" },
      ].map(({ x, y, angle, Icon, color }) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} filter="url(#guide-float)">
          <rect x="-32" y="-32" width="64" height="64" rx="18" fill="url(#guide-icon)" stroke="white" strokeWidth="2" />
          <Icon x="-16" y="-16" size={32} color={color} strokeWidth={1.9} />
        </g>
      ))}
    </svg>
  );
}
