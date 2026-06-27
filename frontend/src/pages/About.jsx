import { Link } from "react-router-dom";
import { MEDIA, SITE } from "../lib/site";
import Reveal from "../components/site/Reveal";

export default function About() {
  return (
    <div data-testid="page-about">
      {/* Heading */}
      <section className="container-x pt-20 pb-12">
        <Reveal>
          <div className="overline">About</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl text-[var(--ink)] leading-[1.02] max-w-4xl">
            A home for Bharatanatyam — passed on, generation to generation.
          </h1>
        </Reveal>
      </section>

      {/* Institute */}
      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="grain overflow-hidden">
              <img
                src={MEDIA.about}
                alt="Bharatanatyam — Nrityanjali"
                className="w-full h-[60vh] lg:h-[80vh] object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-8 text-[var(--ink-soft)] text-lg leading-relaxed">
            <Reveal>
              <div className="overline text-[var(--gold-deep)]">The Institute</div>
            </Reveal>
            <Reveal delay={120}>
              <p>
                Established in <strong className="text-[var(--ink)] font-medium">{SITE.founded}</strong>{" "}
                by {SITE.guru} — a post-graduate from the prestigious{" "}
                <em>Nalanda Nrityakala Mahavidyalaya, Mumbai University</em> —
                <strong className="text-[var(--ink)] font-medium"> Nrityanjali — The Dance Culture</strong>{" "}
                is dedicated to passing Bharatanatyam on to the next generation,
                with rigour and reverence.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p>
                We provide comprehensive training in Bharatanatyam, where
                rigorous technique is balanced with profound theoretical insight.
                Committed to the sanctity of the <em>Guru-Shishya Parampara</em>,
                we nurture precision in our students while honouring the comfort
                of the artist.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p>
                Here, dance is more than movement — it is a discipline that
                cultivates poise, mental clarity, and physical grace: a foundation
                for life.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p>
                Our batches are intentionally kept small, ensuring personal
                attention for every student, especially in the early stages of
                learning — where the priority is not just correct technique but
                kindling a love for the art that lasts a lifetime.
              </p>
            </Reveal>

            <Reveal delay={380}>
              <div className="grid grid-cols-2 gap-6 pt-8 mt-8 border-t border-[var(--border)]">
                <div>
                  <div className="overline">Affiliated to</div>
                  <ul className="mt-3 space-y-1 text-[var(--ink)]">
                    {SITE.affiliations.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="overline">Studios</div>
                  <div className="mt-3 text-[var(--ink)]">Two branches in Kharghar — Sectors 10 &amp; 20</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guru — teaser, full bio lives on /guru */}
      <section className="section-y bg-[var(--surface)]">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="grain overflow-hidden">
                <img
                  src={MEDIA.guruPortrait}
                  alt="Guru Dipti Rohan Masurkar"
                  className="w-full h-[55vh] object-cover object-top"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 lg:pl-8">
              <Reveal>
                <div className="overline text-[var(--gold-deep)]">The Guru</div>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-4 text-[var(--ink)] leading-[1.02]">
                  Smt. Dipti Rohan Masurkar
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-6 overline">BPA &middot; MPA &middot; First Class</div>
                <p className="mt-2 text-sm text-[var(--ink-soft)]">
                  Nalanda Nrityakala Mahavidyalaya, Mumbai University
                </p>
              </Reveal>
              <Reveal delay={280}>
                <p className="mt-8 text-[var(--ink-soft)] text-lg leading-relaxed max-w-2xl">
                  She discovered Bharatanatyam at six and never let it go. Trained
                  under <em>Padmashree Dr. Kanak Rele</em> and{" "}
                  <em>Acharya Malati Agneswaran</em>, Dipti founded Nrityanjali in
                  2011 with a clear conviction: that this art must be transmitted
                  whole — its aesthetics, its spiritual grammar, and the
                  guru-shishya relationship intact.
                </p>
              </Reveal>
              <Reveal delay={360}>
                <Link
                  to="/guru"
                  data-testid="about-link-guru"
                  className="mt-8 inline-flex items-center gap-2 link-underline text-sm tracking-widest uppercase text-[var(--ink)]"
                >
                  Read her full journey &rarr;
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
