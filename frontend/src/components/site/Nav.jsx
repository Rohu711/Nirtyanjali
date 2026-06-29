import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE } from "../../lib/site";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/guru", label: "Guru" },
  { to: "/curriculum", label: "Curriculum & Batches" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-[#F9F6F0]/85 border-b border-[#E2D9C8]/60" : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20 sm:h-24">
        <Link
          to="/"
          data-testid="nav-logo"
          aria-label={SITE.fullName}
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setOpen(false)}
        >
          <img
            src={SITE.logo}
            alt={SITE.fullName}
            className="h-12 sm:h-14 w-auto select-none"
            style={{ mixBlendMode: "multiply" }}
            draggable={false}
          />
          <span className="sr-only">{SITE.fullName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          data-testid="nav-mobile-toggle"
          className="md:hidden p-2 -mr-2 text-[var(--ink)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-[#F9F6F0] border-t border-[#E2D9C8] container-x py-6 flex flex-col gap-5"
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={`mobile-link-${l.label.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link text-base ${isActive ? "active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
