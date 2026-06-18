export default function CitySkyline() {
  return (
    <div
      data-testid="city-skyline"
      className="relative w-full h-[140px] sm:h-[170px] mt-10 overflow-hidden rounded-2xl bg-gradient-to-b from-sky-50 via-emerald-50/60 to-emerald-100/60"
    >
      {/* Trees */}
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        {/* Sun */}
        <circle cx="940" cy="40" r="22" fill="#fde68a" />
        {/* Far buildings */}
        <g fill="#dbeafe" opacity="0.9">
          <rect x="40" y="80" width="60" height="100" />
          <rect x="110" y="60" width="40" height="120" />
          <rect x="160" y="95" width="50" height="85" />
          <rect x="850" y="70" width="55" height="110" />
          <rect x="915" y="90" width="45" height="90" />
          <rect x="970" y="65" width="60" height="115" />
          <rect x="1040" y="85" width="50" height="95" />
        </g>
        {/* Mid buildings */}
        <g fill="#bae6fd" opacity="0.7">
          <rect x="220" y="100" width="60" height="80" />
          <rect x="290" y="85" width="50" height="95" />
          <rect x="700" y="100" width="55" height="80" />
          <rect x="760" y="80" width="45" height="100" />
        </g>
        {/* Ground */}
        <rect x="0" y="170" width="1200" height="30" fill="#dcfce7" />
        {/* Trees */}
        <g fill="#16a34a">
          <circle cx="380" cy="160" r="20" />
          <rect x="377" y="160" width="6" height="20" fill="#78350f" />
          <circle cx="420" cy="155" r="16" />
          <rect x="417" y="155" width="6" height="22" fill="#78350f" />
          <circle cx="640" cy="158" r="22" />
          <rect x="637" y="158" width="6" height="22" fill="#78350f" />
          <circle cx="680" cy="162" r="18" />
          <rect x="677" y="162" width="6" height="18" fill="#78350f" />
        </g>
        {/* Lamp post */}
        <g>
          <rect x="555" y="120" width="3" height="60" fill="#475569" />
          <circle cx="556.5" cy="118" r="6" fill="#fde047" />
        </g>
        {/* Bench */}
        <g fill="#92400e">
          <rect x="460" y="170" width="50" height="3" />
          <rect x="463" y="170" width="3" height="10" />
          <rect x="504" y="170" width="3" height="10" />
        </g>
        {/* Barrier gate */}
        <g>
          <rect x="820" y="135" width="6" height="45" fill="#1e293b" />
          <rect x="820" y="138" width="60" height="4" fill="#f97316" />
          <rect x="822" y="139" width="6" height="2" fill="#fff" />
          <rect x="838" y="139" width="6" height="2" fill="#fff" />
          <rect x="854" y="139" width="6" height="2" fill="#fff" />
        </g>
        {/* Car */}
        <g>
          <rect x="900" y="155" width="60" height="20" rx="6" fill="#fff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="910" y="148" width="40" height="12" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="915" cy="178" r="5" fill="#1e293b" />
          <circle cx="945" cy="178" r="5" fill="#1e293b" />
        </g>
      </svg>
    </div>
  );
}
