export function PixelCameraIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Shutter & viewfinder bump */}
      <rect x="4" y="4" width="4" height="2" fill="#245BA8" />
      <rect x="9" y="3" width="6" height="3" fill="#5A9AE6" />
      <rect x="10" y="4" width="4" height="1" fill="#EAF5FF" />
      {/* Main body */}
      <rect x="2" y="6" width="20" height="14" fill="#FFFFFF" />
      <rect x="2" y="6" width="20" height="1" fill="#0F2D5C" />
      <rect x="2" y="19" width="20" height="1" fill="#0F2D5C" />
      <rect x="2" y="6" width="1" height="14" fill="#0F2D5C" />
      <rect x="21" y="6" width="1" height="14" fill="#0F2D5C" />
      {/* Sky-blue stripe */}
      <rect x="3" y="7" width="18" height="3" fill="#A8D4FF" />
      {/* Flash */}
      <rect x="16" y="8" width="4" height="2" fill="#FFF394" />
      <rect x="17" y="8" width="2" height="1" fill="#FFFFFF" />
      {/* Lens ring */}
      <rect x="8" y="9" width="8" height="8" fill="#0F2D5C" />
      <rect x="9" y="10" width="6" height="6" fill="#5A9AE6" />
      <rect x="10" y="11" width="4" height="4" fill="#1E293B" />
      <rect x="11" y="12" width="1" height="1" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelStarIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="14" fill="#FFD84D" />
      <rect x="1" y="7" width="14" height="2" fill="#FFD84D" />
      <rect x="5" y="5" width="6" height="6" fill="#FFF49C" />
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelSparkleIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="5" y="1" width="2" height="10" fill="#5A9AE6" />
      <rect x="1" y="5" width="10" height="2" fill="#5A9AE6" />
      <rect x="5" y="5" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelFolderIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="3" width="6" height="2" fill="#FFD966" />
      <rect x="1" y="5" width="14" height="9" fill="#FFE699" />
      <rect x="1" y="5" width="14" height="1" fill="#B4861C" />
      <rect x="1" y="13" width="14" height="1" fill="#B4861C" />
      <rect x="1" y="3" width="1" height="11" fill="#B4861C" />
      <rect x="14" y="5" width="1" height="9" fill="#B4861C" />
    </svg>
  );
}

export function RetroWebBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5" aria-label="2000년대 스타일 미니 배너">
      {/* 88x31 Classic Banner 1: DIGI ARCHIVE */}
      <svg width="88" height="31" viewBox="0 0 88 31" shapeRendering="crispEdges" aria-label="Digi Archive 배너">
        <rect width="88" height="31" fill="#0F2D5C" />
        <rect x="1" y="1" width="86" height="29" fill="#5A9AE6" />
        <rect x="2" y="2" width="84" height="27" fill="#EAF5FF" />
        <rect x="2" y="2" width="26" height="27" fill="#245BA8" />
        {/* Tiny pixel camera inside banner */}
        <rect x="7" y="10" width="16" height="11" fill="#FFFFFF" />
        <rect x="11" y="8" width="8" height="2" fill="#FFD84D" />
        <rect x="12" y="12" width="6" height="6" fill="#0F2D5C" />
        <rect x="14" y="14" width="2" height="2" fill="#A8D4FF" />
        <text x="32" y="14" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">DIGI</text>
        <text x="32" y="24" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#245BA8">ARCHIVE</text>
      </svg>

      {/* 88x31 Classic Banner 2: CCD COLOR */}
      <svg width="88" height="31" viewBox="0 0 88 31" shapeRendering="crispEdges" aria-label="CCD Sensor 배너">
        <rect width="88" height="31" fill="#4A6B8A" />
        <rect x="1" y="1" width="86" height="29" fill="#FFFFFF" />
        <rect x="2" y="2" width="84" height="12" fill="#245BA8" />
        <text x="8" y="11" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#FFFFFF">CCD SENSOR</text>
        <rect x="5" y="18" width="12" height="8" fill="#FF99B4" />
        <rect x="18" y="18" width="12" height="8" fill="#FFD84D" />
        <rect x="31" y="18" width="12" height="8" fill="#6BB1FF" />
        <text x="48" y="25" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">2000s</text>
      </svg>

      {/* 88x31 Classic Banner 3: NO LOGIN / FREE */}
      <svg width="88" height="31" viewBox="0 0 88 31" shapeRendering="crispEdges" aria-label="1024x768 Optimized 배너">
        <rect width="88" height="31" fill="#0F2D5C" />
        <rect x="1" y="1" width="86" height="29" fill="#CFE8FF" />
        <rect x="4" y="5" width="8" height="8" fill="#FFD84D" />
        <rect x="6" y="7" width="4" height="4" fill="#FFFFFF" />
        <text x="16" y="13" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">PHOTO</text>
        <text x="16" y="24" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#0033CC">ALBUM OK!</text>
      </svg>

      {/* 88x31 Classic Banner 4: RETRO WEB */}
      <svg width="88" height="31" viewBox="0 0 88 31" shapeRendering="crispEdges" aria-label="Vintage Digicam Guide 배너">
        <rect width="88" height="31" fill="#5C7A99" />
        <rect x="1" y="1" width="86" height="29" fill="#FFFFFF" />
        <rect x="3" y="3" width="82" height="25" fill="#F2F8FF" />
        <text x="8" y="14" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#CC0066">★ RETRO</text>
        <text x="8" y="24" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#0F2D5C">DIGICAM</text>
      </svg>
    </div>
  );
}
