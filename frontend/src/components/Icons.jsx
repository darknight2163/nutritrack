/* Duotone icon set: soft filled body + crisp stroke detail */
const Svg = ({ children, size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);
const soft = { fill: "currentColor", fillOpacity: 0.22, stroke: "none" };

export const LeafIcon = (p) => (
  <Svg {...p}>
    <path d="M5 19C5 10.5 10 5.2 19.5 4.5 19.2 14 14 19 5 19z" {...soft} />
    <path d="M5 19C5 10.5 10 5.2 19.5 4.5 19.2 14 14 19 5 19z" />
    <path d="M5 19c2.6-5 6-8.6 10.2-10.8" />
  </Svg>
);

export const HomeIcon = (p) => (
  <Svg {...p}>
    <path d="M4 11.2L12 4l8 7.2V19a1 1 0 0 1-1 1h-4v-5.2h-6V20H5a1 1 0 0 1-1-1z" {...soft} />
    <path d="M3.5 11.6L12 4l8.5 7.6" />
    <path d="M6 10v9a1 1 0 0 0 1 1h3.2v-5.2h3.6V20H17a1 1 0 0 0 1-1v-9" />
  </Svg>
);

export const FlameIcon = (p) => (
  <Svg {...p}>
    <path d="M12 2.8c.7 3.1 3.2 4.5 4.7 6.8 1.1 1.8 1.5 3.5 1.3 5.2a6 6 0 0 1-12 0c0-2.1.8-3.8 2.2-5.1.3 1.4 1 2.4 2.1 2.9-.2-3.1.4-6.4 1.7-9.8z" {...soft} />
    <path d="M12 2.8c.7 3.1 3.2 4.5 4.7 6.8 1.1 1.8 1.5 3.5 1.3 5.2a6 6 0 0 1-12 0c0-2.1.8-3.8 2.2-5.1.3 1.4 1 2.4 2.1 2.9-.2-3.1.4-6.4 1.7-9.8z" />
    <path d="M12 19.4a2.6 2.6 0 0 1-2.6-2.6c0-1.5 1.3-2.4 2.6-4 1.3 1.6 2.6 2.5 2.6 4a2.6 2.6 0 0 1-2.6 2.6z" fill="currentColor" stroke="none" />
  </Svg>
);

export const GaugeIcon = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="4" width="17" height="16" rx="4" {...soft} />
    <rect x="3.5" y="4" width="17" height="16" rx="4" />
    <path d="M7.4 10.6a5.6 5.6 0 0 1 9.2 0" />
    <path d="M12 14.2l2.4-3.2" />
    <circle cx="12" cy="14.4" r="1.2" fill="currentColor" stroke="none" />
  </Svg>
);

export const FoodSearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" {...soft} />
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.4 15.4L20 20" />
    <path d="M8 12.6c0-2.7 1.9-4.1 4.7-4.2 0 2.8-1.5 4.4-4.7 4.2z" fill="currentColor" stroke="none" />
  </Svg>
);

export const ArrowIcon = (p) => (
  <Svg {...p}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Svg>
);

export const TrendDownIcon = (p) => (
  <Svg {...p}><path d="M3.5 7.5l6 6 4-4 7 7" /><path d="M15.5 16.5h5v-5" /></Svg>
);

export const TrendUpIcon = (p) => (
  <Svg {...p}><path d="M3.5 16.5l6-6 4 4 7-7" /><path d="M15.5 7.5h5v5" /></Svg>
);

export const TargetIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" {...soft} />
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </Svg>
);

export const CloseIcon = (p) => (
  <Svg {...p}><path d="M6 6l12 12" /><path d="M18 6L6 18" /></Svg>
);

export const CheckCircleIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" {...soft} />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.2 12.4l2.5 2.5 5-5.3" />
  </Svg>
);

export const BowlIcon = (p) => (
  <Svg {...p}>
    <path d="M4 11h16a8 8 0 0 1-16 0z" {...soft} />
    <path d="M4 11h16a8 8 0 0 1-16 0z" />
    <path d="M9.5 21h5" />
    <path d="M9 7.5c0-1.2 1-1.4 1-2.5" /><path d="M14 7.5c0-1.2 1-1.4 1-2.5" />
  </Svg>
);

export const PulseIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="16" rx="4" {...soft} />
    <path d="M3.5 12.5h4l2.3-5 3.6 9.5 2.3-4.5h4.8" />
  </Svg>
);

export const MoonIcon = (p) => (
  <Svg {...p}>
    <path d="M20 14.6A8 8 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z" {...soft} />
    <path d="M20 14.6A8 8 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z" />
  </Svg>
);

export const HeartIcon = (p) => (
  <Svg {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20z" {...soft} />
    <path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20z" />
  </Svg>
);

export const PostureIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="5.2" r="2.3" fill="currentColor" stroke="none" />
    <path d="M12 9v6" /><path d="M8 10.8c2.7 1.3 5.3 1.3 8 0" />
    <path d="M12 15l-3 5.2" /><path d="M12 15l3 5.2" />
  </Svg>
);

export const BulbIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2.2h5.2c0-1 .4-1.7 1-2.2A6 6 0 0 0 12 3z" {...soft} />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2.2h5.2c0-1 .4-1.7 1-2.2A6 6 0 0 0 12 3z" />
    <path d="M9.8 18.8h4.4" /><path d="M10.6 21h2.8" />
  </Svg>
);

export const ShieldIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3l7 3v5.5c0 4.3-3 7.8-7 9.5-4-1.7-7-5.2-7-9.5V6z" {...soft} />
    <path d="M12 3l7 3v5.5c0 4.3-3 7.8-7 9.5-4-1.7-7-5.2-7-9.5V6z" />
    <path d="M9.6 9.8l4.8 4.8" /><path d="M14.4 9.8l-4.8 4.8" />
  </Svg>
);
