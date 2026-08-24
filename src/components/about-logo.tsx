import { Logo } from "@/components/logo";

/** Pointy-top hexagons centred at 100,100 — matches the geometry of the mark. */
const HEX_PING = "M100 60 L134.6 80 L134.6 120 L100 140 L65.4 120 L65.4 80 Z";
const HEX_INNER = "M100 42 L150.2 71 L150.2 129 L100 158 L49.8 129 L49.8 71 Z";
const HEX_OUTER = "M100 24 L165.8 62 L165.8 138 L100 176 L34.2 138 L34.2 62 Z";

const OUTER_VERTICES = [
  [100, 24],
  [165.8, 62],
  [165.8, 138],
  [100, 176],
  [34.2, 138],
  [34.2, 62],
] as const;

const SWEEP_MASK = "radial-gradient(circle at center, #000 20%, transparent 64%)";

export function AboutLogo() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden border border-line bg-blue-soft sm:max-w-[360px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,134,207,0.22),transparent_70%)]"
      />

      {/* Grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(26,75,156,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(26,75,156,0.08)_1px,transparent_1px)] [background-size:32px_32px]"
      />

      {/* Radar sweep — oversized so the beam clears the corners as it turns */}
      <div
        aria-hidden
        className="eg-sweep pointer-events-none absolute inset-[-30%]"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(59,134,207,0) 0deg, rgba(59,134,207,0.32) 24deg, rgba(59,134,207,0) 54deg)",
          maskImage: SWEEP_MASK,
          WebkitMaskImage: SWEEP_MASK,
        }}
      />

      <svg
        aria-hidden
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Signal pings radiating out of the mark */}
        {["", "eg-ping-2", "eg-ping-3"].map((delay, i) => (
          <path
            key={i}
            d={HEX_PING}
            className={`eg-shape eg-ping ${delay}`}
            stroke="var(--accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        <path
          d={HEX_INNER}
          className="eg-shape eg-spin-rev"
          stroke="var(--blue)"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        <g className="eg-shape eg-spin">
          <path
            d={HEX_OUTER}
            stroke="var(--accent)"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="5 9"
          />
          {OUTER_VERTICES.map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="2.4"
              fill="var(--accent)"
            />
          ))}
        </g>
      </svg>

      {/* Corner brackets */}
      <span
        aria-hidden
        className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden
        className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden
        className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-blue/40"
      />
      <span
        aria-hidden
        className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-blue/40"
      />

      <span
        aria-hidden
        className="eg-blink absolute right-6 top-6 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(59,134,207,0.9)]"
      />

      <div className="relative z-10 flex flex-col items-center">
        <Logo className="eg-pulse h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32" />
        <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.34em] text-accent sm:text-[10px]">
          Technologies
        </span>
      </div>
    </div>
  );
}
