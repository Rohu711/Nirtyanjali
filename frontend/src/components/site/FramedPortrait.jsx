/**
 * Portrait — elegant, soft cream mat with a hairline gold inner border.
 * No ornaments, no arch. Subtle and editorial.
 * Uses a 4:5 portrait aspect ratio and object-position center top so the face
 * remains visible at every viewport.
 */
export default function FramedPortrait({ src, alt = "" }) {
  return (
    <div data-testid="guru-portrait" className="relative w-full max-w-md mx-auto">
      {/* Outer cream mat */}
      <div
        className="bg-[var(--bg)] p-2 sm:p-3"
        style={{
          boxShadow: "0 30px 80px -32px rgba(44,30,22,0.30)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Hairline gold inner border */}
        <div
          className="relative overflow-hidden grain"
          style={{ outline: "1px solid var(--gold)", outlineOffset: "-6px" }}
        >
          <div className="aspect-[4/5] w-full">
            <img
              src={src}
              alt={alt}
              loading="eager"
              className="w-full h-full object-cover"
              style={{ objectPosition: "center 18%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
