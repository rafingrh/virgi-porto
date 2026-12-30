export default function PlanView() {
  return (
    <div className="hero-plan" aria-hidden="true">
      <svg className="hero-plan-svg" viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dimensions */}
        <g stroke="#8e7d6b" strokeWidth="0.9">
          <path d="M80 57 H400" />
          <path d="M80 52 V62 M400 52 V62" />
          <path d="M57 80 V320" />
          <path d="M52 80 H62 M52 320 H62" />
        </g>
        <g fill="#7f6f5f" fontSize="9.5" fontWeight="600" letterSpacing="1.2" textAnchor="middle">
          <text x="240" y="48" stroke="none">6.60 M</text>
          <text x="45" y="200" stroke="none" transform="rotate(-90 45 200)">5.00 M</text>
        </g>

        {/* Floor and walls */}
        <rect x="80" y="80" width="320" height="240" fill="#f1e9dd" />
        <path d="M76 326 V76 H404" stroke="#37322c" strokeWidth="8" strokeLinecap="square" />
        <path d="M408 72 V326" stroke="#37322c" strokeWidth="5" strokeLinecap="square" />
        <path d="M72 326 H326 M368 326 H408" stroke="#37322c" strokeWidth="5" strokeLinecap="square" />

        {/* Entry door */}
        <path d="M368 326 V286" stroke="#8b7a68" strokeWidth="1.4" />
        <path d="M368 286 A40 40 0 0 0 328 326" stroke="#8b7a68" strokeWidth="1.1" strokeDasharray="4 4" />

        {/* Rug */}
        <rect x="135.7" y="140" width="213.3" height="134.4" rx="6" fill="#eee5d8" stroke="#b88a6e" strokeWidth="1.5" />
        <rect x="146" y="151" width="193" height="112" rx="4" stroke="#d2c1ac" strokeWidth="1" />

        {/* Sideboard along the left wall */}
        <rect x="80" y="173.5" width="24" height="101" rx="2.5" fill="#c39c77" stroke="#96704e" strokeWidth="0.9" />
        <path d="M81 207 H103 M81 240 H103" stroke="#96704e" strokeWidth="0.7" opacity="0.65" />
        <path d="M99 198 V205 M99 231 V238 M99 264 V271" stroke="#caa266" strokeWidth="1.6" strokeLinecap="round" />

        {/* Sofa */}
        <rect x="134.5" y="87" width="157.6" height="47.2" rx="10" fill="#d7c8b7" stroke="#b3a18d" strokeWidth="0.9" />
        <rect x="134.5" y="87" width="157.6" height="12" rx="5" fill="#c8b7a4" />
        <rect x="135" y="94" width="13" height="39" rx="5" fill="#c9b9a6" />
        <rect x="279" y="94" width="13" height="39" rx="5" fill="#c9b9a6" />
        {[149, 192.4, 235.8].map((x) => (
          <rect key={x} x={x} y="99.5" width="41" height="33" rx="5" fill="#e6dccf" stroke="#cbbcab" strokeWidth="0.7" />
        ))}

        {/* Side table and lamp */}
        <circle cx="316.6" cy="117.4" r="12" fill="#c9a67f" stroke="#a37f5b" strokeWidth="0.9" />
        <circle cx="316.6" cy="117.4" r="5.5" fill="#e7bf89" stroke="#a98052" strokeWidth="0.7" />

        {/* Plant */}
        <circle cx="364" cy="117.4" r="21" fill="#7c8e70" fillOpacity="0.24" />
        <circle cx="364" cy="117.4" r="11.5" fill="#bd7b5e" stroke="#965a43" strokeWidth="0.8" />
        <g fill="#6f8364">
          <ellipse cx="364" cy="93" rx="4.5" ry="8" />
          <ellipse cx="386" cy="107" rx="8" ry="4.5" />
          <ellipse cx="380" cy="136" rx="4.5" ry="8" transform="rotate(-38 380 136)" />
          <ellipse cx="347" cy="133" rx="8" ry="4.5" transform="rotate(38 347 133)" />
          <ellipse cx="345" cy="104" rx="4.5" ry="8" transform="rotate(30 345 104)" />
        </g>

        {/* Coffee table */}
        <ellipse cx="223" cy="188" rx="40" ry="27" fill="#bd9670" stroke="#8f6c4f" strokeWidth="1" />
        <rect x="202" y="180" width="27" height="17" rx="3" fill="#e6dccf" stroke="#aa7a5d" strokeWidth="0.8" transform="rotate(-8 215 188)" />
        <rect x="207" y="181" width="21" height="13" rx="2" fill="#b56d4e" transform="rotate(4 217 188)" />
        <circle cx="237" cy="197" r="5" fill="#7d8269" />

        {/* Accent chair */}
        <g transform="translate(339.4 250.4) rotate(33.5)">
          <rect x="-22" y="-24" width="44" height="48" rx="9" fill="#bb7b5c" stroke="#965f47" strokeWidth="0.9" />
          <rect x="-22" y="-18" width="6" height="38" rx="3" fill="#a96a4f" />
          <rect x="16" y="-18" width="6" height="38" rx="3" fill="#a96a4f" />
          <rect x="-19" y="-22" width="38" height="10" rx="4" fill="#a96a4f" />
          <rect x="-16" y="-10" width="32" height="28" rx="6" fill="#cf9274" stroke="#b6785b" strokeWidth="0.7" />
          <ellipse cx="0" cy="-3" rx="10" ry="5" fill="#eee5d8" />
        </g>
      </svg>
    </div>
  );
}
