export default function BlueprintWireframe() {
  return (
    <svg viewBox="0 0 460 360" fill="none" className="h-auto w-full">
      <rect
        x="20"
        y="20"
        width="420"
        height="300"
        rx="10"
        className="draw-line"
        stroke="#0B0F19"
        strokeWidth="1.5"
      />
      <line
        x1="20"
        y1="58"
        x2="440"
        y2="58"
        className="draw-line d2"
        stroke="#0B0F19"
        strokeWidth="1.5"
      />
      <circle cx="42" cy="39" r="4" className="fade-in d1" fill="#FFB020" />
      <circle cx="58" cy="39" r="4" className="fade-in d1" fill="#3652FF" />
      <circle cx="74" cy="39" r="4" className="fade-in d1" fill="#0B0F19" />
      <rect x="44" y="82" width="150" height="14" rx="3" className="fade-in d2" fill="#0B0F19" />
      <rect x="44" y="108" width="230" height="8" rx="3" className="fade-in d2" fill="#9CA3AF" />
      <rect x="44" y="124" width="190" height="8" rx="3" className="fade-in d2" fill="#9CA3AF" />
      <rect x="44" y="150" width="100" height="30" rx="6" className="fade-in d3" fill="#3652FF" />
      <rect
        x="256"
        y="82"
        width="146"
        height="120"
        rx="8"
        className="draw-line d3"
        stroke="#3652FF"
        strokeWidth="1.5"
      />
      <rect
        x="44"
        y="210"
        width="120"
        height="80"
        rx="8"
        className="draw-line d3"
        stroke="#0B0F19"
        strokeWidth="1.2"
        opacity="0.4"
      />
      <rect
        x="176"
        y="210"
        width="120"
        height="80"
        rx="8"
        className="draw-line d3"
        stroke="#0B0F19"
        strokeWidth="1.2"
        opacity="0.4"
      />
      <rect
        x="308"
        y="210"
        width="94"
        height="80"
        rx="8"
        className="draw-line d3"
        stroke="#0B0F19"
        strokeWidth="1.2"
        opacity="0.4"
      />
    </svg>
  );
}
