export function TopographyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[100svh] bottom-0 z-0 overflow-hidden opacity-[0.06]"
      style={{ maskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 100%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 100%)" }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 2400" preserveAspectRatio="none" fill="none" stroke="var(--topo-stroke)" strokeWidth="1.4">
        <path d="M-80 260 C 180 190, 320 330, 610 250 S 1050 150, 1520 240" />
        <path d="M-80 310 C 200 240, 360 390, 640 300 S 1080 200, 1520 290" />
        <path d="M-80 360 C 220 290, 400 450, 670 350 S 1110 250, 1520 340" />
        <path d="M-80 720 C 160 640, 390 810, 700 710 S 1120 590, 1520 700" />
        <path d="M-80 770 C 180 690, 420 860, 730 760 S 1150 640, 1520 750" />
        <path d="M-80 820 C 200 740, 450 910, 760 810 S 1180 690, 1520 800" />
        <path d="M-80 1180 C 180 1100, 360 1280, 660 1170 S 1080 1060, 1520 1160" />
        <path d="M-80 1230 C 200 1150, 390 1330, 690 1220 S 1110 1110, 1520 1210" />
        <path d="M-80 1280 C 220 1200, 420 1380, 720 1270 S 1140 1160, 1520 1260" />
        <path d="M-80 1640 C 160 1560, 390 1730, 700 1630 S 1120 1510, 1520 1620" />
        <path d="M-80 1690 C 180 1610, 420 1780, 730 1680 S 1150 1560, 1520 1670" />
        <path d="M-80 1740 C 200 1660, 450 1830, 760 1730 S 1180 1610, 1520 1720" />
        <path d="M-80 2100 C 180 2020, 360 2200, 660 2090 S 1080 1980, 1520 2080" />
        <path d="M-80 2150 C 200 2070, 390 2250, 690 2140 S 1110 2030, 1520 2130" />
        <path d="M-80 2200 C 220 2120, 420 2300, 720 2190 S 1140 2080, 1520 2180" />
      </svg>
    </div>
  );
}
