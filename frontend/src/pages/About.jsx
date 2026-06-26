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
            A sanctuary for the classical arts in Kharghar.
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
                our institute is a sanctuary for the classical arts.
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

      {/* Guru — long form */}
      <section className="section-y bg-[var(--surface)]">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <div className="overline text-[var(--gold-deep)]">The Guru</div>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-4 text-[var(--ink)] leading-[1.02]">
                Smt. Dipti Rohan Masurkar
              </h2>
              <div className="mt-6 overline">BPA &middot; MPA &middot; First Class</div>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                Nalanda Nrityakala Mahavidyalaya, Mumbai University
              </p>
              <div className="mt-10 grain overflow-hidden">
                <img
                  src={MEDIA.guruPortrait}
                  alt="Guru Dipti Rohan Masurkar"
                  className="w-full h-[55vh] object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-7 text-[var(--ink-soft)] text-lg leading-relaxed lg:pl-10">
              <Reveal>
                <p>
                  Guru Dipti Rohan Masurkar discovered Bharatanatyam at the age of six —
                  and from that first encounter, her relationship with the art form was
                  never casual. What began as a child’s curiosity deepened, over decades,
                  into a vocation: to learn the dance with rigour, to perform it with
                  devotion, and to pass it on without dilution.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p>
                  Her academic foundation is uncommon in its depth. Dipti holds a Bachelor
                  and Master of Performing Arts in Dance, both with First Class from
                  Nalanda Nrityakala Mahavidyalaya — one of India’s most respected
                  institutions for classical dance scholarship. This grounding is visible
                  in her teaching: the lines are correct, the geometry of each pose is
                  precise, and no shortcut is permitted in the pursuit of form.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p>
                  She considers herself fortunate to have trained under luminaries
                  including <em>Padmashree Dr. Kanak Rele</em> and{" "}
                  <em>Acharya Malati Agneswaran</em> — teachers whose own mastery set an
                  uncompromising standard that she carries into every class she holds.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <p>
                  Before founding Nrityanjali, she taught at several of Navi Mumbai’s
                  reputed schools and dance institutions, sharpening her pedagogy across
                  age groups and contexts.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p>
                  In 2011, she established <em>Nrityanjali — The Dance Culture</em> in
                  Kharghar, affiliated to Nalanda Dance Research Centre and Akhil Bhartiya
                  Gandharva Mahavidyalaya. The institute was born from a clear conviction:
                  that Bharatanatyam must be transmitted not merely as technique, but as a
                  complete civilisational inheritance — its aesthetics, its spiritual
                  grammar, and the discipline of the guru-shishya relationship intact.
                </p>
              </Reveal>
              <Reveal delay={360}>
                <p>
                  Her students range from five-year-olds taking their first steps in
                  araimandi, to working professionals and mothers who return to the art
                  as adults. In an era where screens fragment attention and stillness is
                  increasingly rare, she regards Bharatanatyam as one of the few
                  disciplines that trains the mind and the body simultaneously —
                  demanding concentration, physical presence, and an awareness of rhythm
                  that no algorithm can replicate.
                </p>
              </Reveal>
              <Reveal delay={420}>
                <p>
                  Over fifteen years, her students have performed on stages across Mumbai,
                  Navi Mumbai, Goa, Chennai, and Singapore, won national-level
                  competitions, and — most significantly — presented their Arangetrams:
                  the formal debut that marks a dancer’s readiness to stand before an
                  audience alone. That milestone, for Dipti, is the truest measure of her work.
                </p>
              </Reveal>
              <Reveal delay={480}>
                <blockquote className="border-l-2 border-[var(--gold)] pl-6 italic font-display text-2xl text-[var(--ink)]">
                  “Bharatanatyam is as deep as you are willing to dive into it.
                  The dancer, at every stage, remains a student first.”
                </blockquote>
              </Reveal>
              <Reveal delay={540}>
                <p>
                  She continues to take lessons from her Guru, Acharya Malati Agneswaran,
                  steadily working through the finer and more demanding aspects of the
                  art — modelling for her students the most important lesson of the tradition.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
