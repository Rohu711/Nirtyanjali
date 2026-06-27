/**
 * FramedPortrait — a temple-window inspired decorative frame for a portrait.
 * Soft cusped arch on top, gold double-border, and four lotus-petal corner ornaments.
 */
export default function FramedPortrait({ src, alt = "" }) {
  return (
    <div data-testid="framed-portrait" className="relative w-full max-w-md mx-auto">
      {/* Outer ornament layer */}
      <div className="relative p-3 sm:p-4">
        {/* Gold double border with cusped top */}
        <div
          className="relative bg-[var(--bg)]"
          style={{
            border: "1px solid var(--gold)",
            boxShadow: "0 30px 80px -30px rgba(44,30,22,0.35)",
          }}
        >
          <div
            className="relative overflow-hidden"
            style={{
              margin: "10px",
              border: "1px solid var(--gold)",
              borderTopLeftRadius: "60% 22%",
              borderTopRightRadius: "60% 22%",
            }}
          >
            <img
              src={src}
              alt={alt}
              className="w-full h-[68vh] sm:h-[72vh] object-cover object-top block"
              loading="eager"
            />
            {/* faint warm wash at the bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--ink)]/15 to-transparent" />
          </div>

          {/* Top centre ornament — lotus motif */}
          <svg
            viewBox="0 0 120 28"
            className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 sm:w-36 text-[var(--gold)]"
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M2 22 H118" />
              <path d="M60 22 C 50 10, 40 8, 30 14" />
              <path d="M60 22 C 70 10, 80 8, 90 14" />
              <circle cx="60" cy="8" r="3.2" fill="currentColor" />
              <circle cx="30" cy="14" r="1.6" fill="currentColor" />
              <circle cx="90" cy="14" r="1.6" fill="currentColor" />
            </g>
          </svg>

          {/* Bottom centre ornament */}
          <svg
            viewBox="0 0 120 28"
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 sm:w-36 text-[var(--gold)] rotate-180"
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M2 22 H118" />
              <path d="M60 22 C 50 10, 40 8, 30 14" />
              <path d="M60 22 C 70 10, 80 8, 90 14" />
              <circle cx="60" cy="8" r="3.2" fill="currentColor" />
              <circle cx="30" cy="14" r="1.6" fill="currentColor" />
              <circle cx="90" cy="14" r="1.6" fill="currentColor" />
            </g>
          </svg>

          {/* Four corner ornaments */}
          {[
            "top-0 left-0",
            "top-0 right-0 scale-x-[-1]",
            "bottom-0 left-0 scale-y-[-1]",
            "bottom-0 right-0 scale-x-[-1] scale-y-[-1]",
          ].map((pos) => (
            <svg
              key={pos}
              viewBox="0 0 40 40"
              className={`absolute ${pos} w-10 sm:w-12 text-[var(--gold)]`}
              aria-hidden="true"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M0 14 C 10 14, 14 10, 14 0" />
                <path d="M0 22 C 18 22, 22 18, 22 0" />
                <circle cx="9" cy="9" r="1.4" fill="currentColor" />
              </g>
            </svg>
          ))}
        </div>
      </div>

      {/* Soft pedestal shadow */}
      <div
        aria-hidden="true"
        className="mx-auto mt-2 h-3 w-3/4 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(44,30,22,0.22), transparent)" }}
      />
    </div>
  );
}
