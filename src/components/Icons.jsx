import React from 'react';

export const RingsIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="9" cy="12" r="6" stroke="currentColor" />
    <circle cx="15" cy="12" r="6" stroke="currentColor" strokeDasharray="1 2" />
    <path d="M12 6L13.5 3.5L15 4" stroke="currentColor" />
  </svg>
);

export const HeartIcon = ({ className = "w-6 h-6", size = 24, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const SparkleIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" strokeOpacity="0.4" />
    <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4Z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export const BabyFootprintsIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Left tiny foot */}
    <ellipse cx="8" cy="14" rx="2.5" ry="3.5" stroke="currentColor" />
    <circle cx="6.5" cy="8.5" r="0.7" fill="currentColor" />
    <circle cx="8" cy="8" r="0.7" fill="currentColor" />
    <circle cx="9.5" cy="8.5" r="0.7" fill="currentColor" />
    {/* Right tiny foot */}
    <ellipse cx="16" cy="12" rx="2.5" ry="3.5" stroke="currentColor" />
    <circle cx="14.5" cy="6.5" r="0.7" fill="currentColor" />
    <circle cx="16" cy="6" r="0.7" fill="currentColor" />
    <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
  </svg>
);

export const BotanicalBranch = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 35 C 15 25, 25 15, 35 5" />
    <path d="M15 25 C 12 20, 15 15, 18 17 C 21 19, 18 24, 15 25" fill="currentColor" fillOpacity="0.1" />
    <path d="M25 15 C 22 10, 25 5, 28 7 C 31 9, 28 14, 25 15" fill="currentColor" fillOpacity="0.1" />
    <path d="M18 22 C 23 20, 27 22, 26 25 C 25 28, 20 27, 18 22" fill="currentColor" fillOpacity="0.1" />
    <path d="M28 12 C 33 10, 37 12, 36 15 C 35 18, 30 17, 28 12" fill="currentColor" fillOpacity="0.1" />
  </svg>
);

export const MoonStarsIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    <path d="M19 3v4M17 5h4" strokeWidth="1.2" />
    <circle cx="8" cy="9" r="0.5" fill="currentColor" />
    <circle cx="10" cy="15" r="0.5" fill="currentColor" />
  </svg>
);

export const MusicNoteIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

export const CloseIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const ChevronLeftIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

export const ChevronRightIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const BookOpenIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

export const WaxSealIcon = ({ className = "w-8 h-8", size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <circle cx="20" cy="20" r="18" fill="#C5A059" fillOpacity="0.18" stroke="#C5A059" strokeWidth="1.5" strokeDasharray="3 2" />
    <circle cx="20" cy="20" r="13" fill="#C5A059" fillOpacity="0.25" />
    <path d="M16 16 C 18 14, 22 14, 24 16 C 26 18, 26 21, 23 23 C 21 24, 19 25, 20 27" stroke="#8C6E2E" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="20" cy="29" r="0.8" fill="#8C6E2E" />
  </svg>
);

export const RotateCcwIcon = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

export const VolumeIcon = ({ className = "w-5 h-5", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const VolumeMuteIcon = ({ className = "w-5 h-5", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);

export const PlayIcon = ({ className = "w-5 h-5", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
);

export const PauseIcon = ({ className = "w-5 h-5", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);



