/**
 * Portrait — clean, unframed, editorial.
 * Object-position top so headshots crop gracefully.
 */
export default function FramedPortrait({ src, alt = "" }) {
  return (
    <div data-testid="guru-portrait" className="relative w-full">
      <div className="grain overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="eager"
          className="w-full h-[60vh] sm:h-[70vh] lg:h-[78vh] object-cover object-top block"
        />
      </div>
    </div>
  );
}
