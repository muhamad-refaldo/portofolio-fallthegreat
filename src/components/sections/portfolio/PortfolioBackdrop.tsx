"use client";

export function PortfolioBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-backdrop="portfolio"
      className="portfolio-backdrop pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="portfolio-backdrop__far">
        <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="draft-minor" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="var(--bd-ink)" strokeWidth="0.6" opacity="0.068" />
            </pattern>
            <pattern id="draft-major" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect width="100" height="100" fill="url(#draft-minor)" />
              <path d="M100 0H0V100" fill="none" stroke="var(--bd-ink)" strokeWidth="1" opacity="0.09" />
            </pattern>
            <radialGradient id="draft-fade" cx="50%" cy="50%" r="78%">
              <stop offset="45%" stopColor="#fff" stopOpacity="1" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="draft-mask">
              <rect width="1440" height="1000" fill="url(#draft-fade)" />
            </mask>
          </defs>
          <rect width="1440" height="1000" fill="url(#draft-major)" mask="url(#draft-mask)" />
        </svg>
      </div>

      <div className="portfolio-backdrop__mid">
        <svg className="portfolio-backdrop__ruler h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <g stroke="var(--bd-ink)" strokeWidth="1" opacity="0.19">
            {[260, 480, 700, 920, 1140].map((x) => (
              <path key={`t${x}`} d={`M${x} 22 v12 M${x} 866 v12`} />
            ))}
          </g>
          <g stroke="var(--bd-ink)" strokeWidth="1" opacity="0.26">
            {[
              [180, 150],
              [1290, 210],
              [240, 760],
              [1210, 700],
            ].map(([x, y]) => (
              <path key={`x${x}-${y}`} d={`M${x - 6} ${y} h12 M${x} ${y - 6} v12`} />
            ))}
          </g>
          <g fill="var(--bd-accent)" opacity="0.32">
            {[
              [430, 250],
              [1020, 300],
              [600, 680],
              [900, 640],
            ].map(([x, y]) => (
              <circle key={`d${x}-${y}`} cx={x} cy={y} r="2.2" />
            ))}
          </g>
        </svg>
      </div>

      <div className="portfolio-backdrop__watermark">
        <svg className="portfolio-backdrop__mark portfolio-backdrop__mark--projects" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMid meet" fill="none">
          <text x="720" y="150" textAnchor="middle" stroke="var(--bd-ink)" strokeWidth="1.6" fontSize="126" fontWeight="800" letterSpacing="2">
            SELECTED PROJECTS
          </text>
        </svg>
        <svg className="portfolio-backdrop__mark portfolio-backdrop__mark--certificates" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMid meet" fill="none">
          <text x="720" y="150" textAnchor="middle" stroke="var(--bd-ink)" strokeWidth="1.6" fontSize="126" fontWeight="800" letterSpacing="2">
            CERTIFIED ARCHIVE
          </text>
        </svg>
      </div>

      <div className="portfolio-backdrop__glow" />
    </div>
  );
}
