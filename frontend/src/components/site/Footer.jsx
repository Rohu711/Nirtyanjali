import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";
import { SITE } from "../../lib/site";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="container-x py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-display text-3xl text-[var(--ink)]">
            {SITE.name}
          </div>
          <div className="overline mt-1 text-[var(--gold-deep)]">
            {SITE.tagline}
          </div>
          <p className="mt-6 text-[var(--ink-soft)] max-w-md leading-relaxed">
            A Bharatanatyam training institute in Kharghar, Navi Mumbai.
            Established {SITE.founded} by {SITE.guru}. Rooted in the
            Guru-Shishya Parampara.
          </p>
          <div className="mt-6 overline">Affiliated to</div>
          <ul className="mt-2 text-sm text-[var(--ink-soft)] space-y-1">
            {SITE.affiliations.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="overline mb-4">Explore</div>
          <ul className="space-y-3 text-[var(--ink)]">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Guru", "/guru"],
              ["Curriculum", "/curriculum"],
              ["Gallery", "/gallery"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  data-testid={`footer-link-${label.toLowerCase()}`}
                  className="link-underline text-sm"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="overline mb-4">Visit / Contact</div>
          <a
            href={SITE.phoneHref}
            data-testid="footer-phone"
            className="flex items-center gap-2 text-[var(--ink)] link-underline"
          >
            <Phone size={14} /> <span>{SITE.phone}</span>
          </a>
          <div className="mt-5 space-y-5 text-sm text-[var(--ink-soft)]">
            {SITE.branches.map((b) => (
              <div key={b.id} className="flex gap-3">
                <MapPin size={14} className="mt-1 shrink-0 text-[var(--gold-deep)]" />
                <div>
                  <div className="text-[var(--ink)] mb-1">{b.name}</div>
                  {b.lines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} {SITE.name} — {SITE.tagline}. All rights reserved.
        </div>
        <div className="overline">Bharatanatyam · Kharghar · Navi Mumbai</div>
      </div>
    </footer>
  );
}
