import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE } from "../../lib/site";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/guru", label: "Guru" },
  { to: "/curriculum", label: "Curriculum" },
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
      <div className="container-x flex items-center justify-between h-16 sm:h-20">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-baseline gap-2 group"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-2xl sm:text-3xl tracking-tight text-[var(--ink)]">
            {SITE.name}
          </span>
          <span className="hidden sm:inline overline text-[var(--gold-deep)]">
            {SITE.tagline}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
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

        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          data-testid="nav-cta-enquire"
          className="hidden md:inline-flex btn-outline"
        >
          Enquire
        </a>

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
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noreferrer"
            data-testid="mobile-cta-enquire"
            className="btn-outline justify-center mt-2"
            onClick={() => setOpen(false)}
          >
            Enquire on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
