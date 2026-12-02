export function HhInteriorV2HeartIcon({ filled = false }: { filled?: boolean }) {
  if (filled) {
    return (
      <svg className="hh-interior-v2-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    );
  }
  return (
    <svg className="hh-interior-v2-icon hh-interior-v2-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 20s-6.5-4.2-8.5-8.2C2.2 8.5 4.5 5 8 5c2 0 3.2 1 4 2 0.8-1 2-2 4-2 3.5 0 5.8 3.5 4.5 6.8C18.5 15.8 12 20 12 20z" />
    </svg>
  );
}

export function HhInteriorV2CalendarIcon() {
  return (
    <svg className="hh-interior-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function HhInteriorV2MapPinIcon() {
  return (
    <svg className="hh-interior-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function HhInteriorV2ArrowIcon() {
  return (
    <svg className="hh-interior-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HhInteriorV2UsersIcon({ large = false }: { large?: boolean }) {
  return (
    <svg
      className={large ? "hh-interior-v2-icon hh-interior-v2-icon-lg" : "hh-interior-v2-icon"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="9" cy="7" r="3" />
      <circle cx="17" cy="8" r="2.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c0-2.5 1.8-4.5 4-5" />
    </svg>
  );
}

export function HhInteriorV2GradIcon() {
  return (
    <svg className="hh-interior-v2-icon hh-interior-v2-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3 2 8l10 5 10-5-10-5z" />
      <path d="M6 10v5c0 2 2.5 4 6 4s6-2 6-4v-5" />
    </svg>
  );
}

export function HhInteriorV2ChurchIcon() {
  return (
    <svg className="hh-interior-v2-icon hh-interior-v2-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3v4M10 5h4" />
      <path d="M6 21V9l6-4 6 4v12" />
      <path d="M4 21h16" />
    </svg>
  );
}

export function HhInteriorV2MailIcon() {
  return (
    <svg className="hh-interior-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function HhInteriorV2HeroWaves() {
  return (
    <svg
      className="hh-interior-v2-hero-waves"
      viewBox="0 0 520 160"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill="#008c96"
        fillOpacity="0.18"
        d="M120,0 C200,60 280,20 360,70 C420,105 460,40 520,80 L520,160 L120,160 Z"
      />
      <path
        fill="#008c96"
        fillOpacity="0.32"
        d="M180,20 C260,80 340,30 420,75 C460,100 495,55 520,95 L520,160 L180,160 Z"
      />
      <path
        fill="#ffffff"
        fillOpacity="0.35"
        d="M240,40 C310,90 380,45 460,85 C490,105 510,70 520,100 L520,160 L240,160 Z"
      />
    </svg>
  );
}