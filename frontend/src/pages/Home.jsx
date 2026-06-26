import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SITE, MEDIA } from "../lib/site";
import Reveal from "../components/site/Reveal";

export default function Home() {
  return (
    <div data-testid="page-home">
      {/* Hero */}
      <section
        data-testid="home-hero"
        className="container-x grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch min-h-[85vh] py-12 lg:py-20"
      >
        {/* Image */}
        <div className="lg:col-span-7 relative grain order-2 lg:order-1">
          <div className="relative h-[60vh] lg:h-[80vh] overflow-hidden">
            <img
              src={MEDIA.hero}
              alt="Bharatanatyam dancer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 overline text-white/90 mix-blend-difference">
              Estd. {SITE.founded} · Kharghar
            </div>
          </div>
        </div>

        {/* Text panel */}
        <div className="lg:col-span-5 flex flex-col justify-center order-1 lg:order-2">
          <Reveal>
            <div className="hero-eyebrow">Bharatanatyam Training Institute</div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[var(--ink)]">
              {SITE.name}
              <span className="block mt-2 italic text-[var(--gold-deep)] text-3xl sm:text-4xl lg:text-5xl">
                — the dance culture
              </span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 text-[var(--ink-soft)] text-lg leading-relaxed max-w-md">
              A quiet, rigorous home for classical dance. Precision in technique,
              reverence for tradition, and a teacher who began this journey at six.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/curriculum" data-testid="home-cta-curriculum" className="btn-gold">
                Curriculum &amp; Batches <ArrowUpRight size={16} />
              </Link>
              <Link to="/about" data-testid="home-cta-about" className="btn-outline">
                Meet the Guru
              </Link>
            </div>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["15+", "Years teaching"],
                ["2", "Studios in Kharghar"],
                ["∞", "Students &amp; Arangetrams"],
              ].map(([k, v]) => (
                <div key={v}>
                  <div className="font-display text-4xl text-[var(--ink)]">{k}</div>
                  <div className="overline mt-2" dangerouslySetInnerHTML={{ __html: v }} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Intro */}
      <section className="section-y bg-[var(--surface)]">
        <div className="container-x max-w-4xl">
          <Reveal>
            <div className="divider-ornament overline">Guru-Shishya Parampara</div>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[var(--ink)]">
              “Dance is more than movement — it is a discipline that
              cultivates poise, mental clarity, and physical grace:
              a foundation for life.”
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-10 text-[var(--ink-soft)] text-lg leading-relaxed max-w-2xl">
              Established in {SITE.founded} by {SITE.guru} — a post-graduate
              of Nalanda Nrityakala Mahavidyalaya, Mumbai University —
              Nrityanjali is a sanctuary for the classical arts. Batches
              are intentionally kept small so every student is seen.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three-pillar */}
      <section className="container-x section-y">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="overline">What we offer</div>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-[var(--ink)]">
              A complete classical education.
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              From a child’s first araimandi to a working professional’s quiet
              return to the art, our curriculum holds room for every kind of dancer.
            </p>
            <Link
              to="/curriculum"
              data-testid="home-link-curriculum"
              className="mt-8 inline-flex items-center gap-2 link-underline text-sm tracking-widest uppercase"
            >
              Explore curriculum <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6">
            {[
              ["Standard", "7-Year Course", "Complete syllabus from adavus to varnams."],
              ["Advanced", "Intermediate +", "For continuing students ready for depth."],
              ["Private", "Competitions", "Short-term one-to-one, at-class or online."],
            ].map(([tag, title, desc], i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="border border-[var(--border)] bg-white/40 p-8 h-full hover:bg-white/70 transition-colors duration-500">
                  <div className="overline text-[var(--gold-deep)]">{tag}</div>
                  <div className="font-display text-2xl mt-3 text-[var(--ink)]">{title}</div>
                  <p className="mt-4 text-sm text-[var(--ink-soft)] leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="section-y bg-[var(--ink)] text-[var(--bg)]">
        <div className="container-x grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8">
            <div className="overline" style={{ color: "#D4A35A" }}>Admissions open</div>
            <h2 className="font-display text-4xl sm:text-5xl mt-4">
              Begin your training at Nrityanjali.
            </h2>
            <p className="mt-5 text-[#F0EBE1]/80 max-w-2xl leading-relaxed">
              Visit either of our Kharghar studios for an in-person introduction, or
              send us a note — we’ll guide you to the batch best suited to you.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link to="/contact" data-testid="home-cta-contact" className="btn-gold">
              Begin enquiry <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
