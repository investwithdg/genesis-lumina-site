/**
 * Supercar & Engine visual motif library.
 * Full-resolution 24-bit looping H.264 MP4s (with native HD PNG posters) power the signature
 * Supercar Side, Engine Block, and Airflow surfaces with zero GIF grain or color banding.
 * Front, Rear, and Wheel remain crisp studio stills.
 */
import supercarSideVideo from "@/assets/supercar-side.mp4";
import supercarSideImg from "@/assets/supercar-side.png";
import supercarFrontImg from "@/assets/supercar-front.png";
import supercarRearImg from "@/assets/supercar-rear.png";
import motifEngineVideo from "@/assets/motif-engine.mp4";
import motifEngineImg from "@/assets/motif-engine.png";
import motifWheelImg from "@/assets/motif-wheel.png";
import motifAirflowVideo from "@/assets/motif-airflow.mp4";
import motifAirflowImg from "@/assets/motif-airflow.png";

interface MotifProps {
  className?: string;
  style?: React.CSSProperties;
}

/* Shared styling for dark studio assets to blend cleanly with dark surfaces. */
const imageBlend: React.CSSProperties = {
  mixBlendMode: "lighten",
};

/* ─────────────────────────────────────────────────────────────
   1. SIDE PROFILE — HD looping studio sweep
   ───────────────────────────────────────────────────────────── */
export const SupercarSide = ({ className, style }: MotifProps) => (
  <video
    src={supercarSideVideo}
    poster={supercarSideImg}
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    aria-hidden
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   2. FRONT THREE-QUARTER — studio still
   ───────────────────────────────────────────────────────────── */
export const SupercarFront = ({ className, style }: MotifProps) => (
  <img
    src={supercarFrontImg}
    alt=""
    aria-hidden
    loading="lazy"
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   3. REAR PROFILE — studio still
   ───────────────────────────────────────────────────────────── */
export const SupercarRear = ({ className, style }: MotifProps) => (
  <img
    src={supercarRearImg}
    alt=""
    aria-hidden
    loading="lazy"
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   4. MASCOT BADGE — brand mark for chrome (nav, footer, sticky)
   ───────────────────────────────────────────────────────────── */
export const SupercarBadge = ({ className, style }: MotifProps) => (
  <img
    src="/logo.png"
    alt="Lumina Logo"
    className={className}
    style={{ filter: "invert(1)", objectFit: "contain", ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   5. ENGINE MOTIF — HD looping studio rim-light
   ───────────────────────────────────────────────────────────── */
export const EngineMotif = ({ className, style }: MotifProps) => (
  <video
    src={motifEngineVideo}
    poster={motifEngineImg}
    autoPlay
    loop
    muted
    playsInline
    preload="metadata"
    aria-hidden
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   6. AIRFLOW MOTIF — HD looping wind-tunnel streamlines
   ───────────────────────────────────────────────────────────── */
export const AirflowMotif = ({ className, style }: MotifProps) => (
  <video
    src={motifAirflowVideo}
    poster={motifAirflowImg}
    autoPlay
    loop
    muted
    playsInline
    preload="metadata"
    aria-hidden
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   7. WHEEL MOTIF — studio still
   ───────────────────────────────────────────────────────────── */
export const WheelMotif = ({ className, style }: MotifProps) => (
  <img
    src={motifWheelImg}
    alt=""
    aria-hidden
    loading="lazy"
    className={className}
    style={{ ...imageBlend, ...style }}
  />
);

/* ─────────────────────────────────────────────────────────────
   8. GAUGE — analog dial for BPE metric surfaces
   ───────────────────────────────────────────────────────────── */
export const Gauge = ({
  value = 72,
  label = "RELIABILITY",
  className,
}: {
  value?: number;
  label?: string;
  className?: string;
}) => {
  const angle = -135 + (value / 100) * 270;
  const rad = (angle * Math.PI) / 180;
  const x = 60 + 40 * Math.cos(rad);
  const y = 60 + 40 * Math.sin(rad);
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden>
      <path d="M 20 78 A 40 40 0 1 1 100 78" stroke="currentColor" strokeWidth="0.8" opacity="0.35" fill="none" />
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (-135 + (i / 8) * 270) * (Math.PI / 180);
        const x1 = 60 + 34 * Math.cos(a);
        const y1 = 60 + 34 * Math.sin(a);
        const x2 = 60 + 40 * Math.cos(a);
        const y2 = 60 + 40 * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" opacity="0.5" />;
      })}
      <path
        d={`M 20 78 A 40 40 0 ${value > 50 ? 1 : 0} 1 ${x} ${y}`}
        stroke="hsl(var(--ember))"
        strokeWidth="1.5"
        fill="none"
      />
      <line x1="60" y1="60" x2={x} y2={y} stroke="currentColor" strokeWidth="0.75" />
      <circle cx="60" cy="60" r="2" fill="currentColor" />
      <text x="60" y="76" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11" fill="currentColor" fontWeight="600">
        {value.toFixed(0).padStart(2, "0")}
      </text>
      <text x="60" y="86" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="5" letterSpacing="1" fill="currentColor" opacity="0.55">
        {label}
      </text>
    </svg>
  );
};
