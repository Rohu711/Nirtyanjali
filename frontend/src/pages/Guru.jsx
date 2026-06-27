import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MEDIA, SITE } from "../lib/site";
import Reveal from "../components/site/Reveal";
import FramedPortrait from "../components/site/FramedPortrait";

export default function Guru() {
  return (
    <div data-testid="page-guru">
      {/* Header */}
      <section className="container-x pt-20 pb-10">
        <Reveal>
          <div className="overline">The Guru</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl text-[var(--ink)] leading-[1.02] max-w-4xl">
            Smt. Dipti Rohan Masurkar
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--ink-soft)]">
            <span className="overline">BPA · MPA · First Class</span>
            <span className="hidden sm:inline text-[var(--gold-deep)]">·</span>
            <span>Nalanda Nrityakala Mahavidyalaya, Mumbai University</span>
          </div>
        </Reveal>
      </section>

      {/* Portrait + bio */}
      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Framed portrait — sticky on desktop */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <FramedPortrait src={MEDIA.guruPortrait} alt="Guru Dipti Rohan Masurkar" />
            <div className="mt-8 text-center">
              <div className="divider-ornament overline justify-center inline-flex">
                Nrityanjali · Estd. {SITE.founded}
              </div>
            </div>
          </Reveal>

          {/* Editorial long-form bio */}
          <div className="lg:col-span-7 space-y-8 text-[var(--ink-soft)] text-lg leading-relaxed">
            <Reveal>
              <p className="first-letter:font-display first-letter:text-7xl first-letter:leading-none first-letter:float-left first-letter:pr-3 first-letter:pt-1 first-letter:text-[var(--gold-deep)]">
                Guru Dipti Rohan Masurkar discovered Bharatanatyam at the age of six —
                and from that first encounter, her relationship with the art form was
                never casual. What began as a child&rsquo;s curiosity deepened, over
                decades, into a vocation: to learn the dance with rigour, to perform
                it with devotion, and to pass it on without dilution.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p>
                Her academic foundation is uncommon in its depth. Dipti holds a
                <em> Bachelor of Performing Arts</em> and a
                <em> Master of Performing Arts in Dance</em>, both with First Class
                from Nalanda Nrityakala Mahavidyalaya, Mumbai University — one of
                India&rsquo;s most respected institutions for classical dance
                scholarship. This formal grounding is visible in her teaching: the
                lines are correct, the geometry of each pose is precise, and no
                shortcut is permitted in the pursuit of form.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="grid sm:grid-cols-2 gap-6 py-6 border-y border-[var(--border)] my-2">
                <div>
                  <div className="overline text-[var(--gold-deep)]">Trained under</div>
                  <ul className="mt-3 space-y-1 text-[var(--ink)] font-display text-xl">
                    <li>Padmashree Dr. Kanak Rele</li>
                    <li>Acharya Malati Agneswaran</li>
                  </ul>
                </div>
                <div>
                  <div className="overline text-[var(--gold-deep)]">Founded</div>
                  <div className="mt-3 font-display text-xl text-[var(--ink)]">
                    Nrityanjali — The Dance Culture
                  </div>
                  <div className="mt-1 text-sm">Kharghar, Navi Mumbai · 2011</div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <p>
                She considers herself fortunate to have trained under luminaries
                including <em>Padmashree Dr. Kanak Rele</em> and{" "}
                <em>Acharya Malati Agneswaran</em> — teachers whose own mastery set
                an uncompromising standard that she carries into every class she holds.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <p>
                Before founding Nrityanjali, she taught at several of Navi
                Mumbai&rsquo;s reputed schools and dance institutions, sharpening
                her pedagogy across age groups and contexts. In 2011, she
                established <em>Nrityanjali — The Dance Culture</em> in Kharghar,
                affiliated to Nalanda Dance Research Centre and Akhil Bhartiya
                Gandharva Mahavidyalaya. The institute was born from a clear
                conviction: that Bharatanatyam must be transmitted not merely as
                technique, but as a complete civilisational inheritance — its
                aesthetics, its spiritual grammar, and the discipline of the
                guru-shishya relationship intact.
              </p>
            </Reveal>

            <Reveal delay={340}>
              <p>
                Today, with over fifteen years of teaching experience behind her,
                Nrityanjali has become a quietly reputed name in the classical
                dance landscape of Navi Mumbai. Her students range from
                five-year-olds taking their first steps in araimandi, to working
                professionals and mothers who return to the art as adults. Dipti
                sees this breadth as central to her mission.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <blockquote className="border-l-2 border-[var(--gold)] pl-6 italic font-display text-2xl sm:text-3xl text-[var(--ink)] leading-snug">
                “In an era where screens fragment attention and stillness is
                increasingly rare, Bharatanatyam is one of the few disciplines
                that trains the mind and the body simultaneously — demanding
                concentration, physical presence, and an awareness of rhythm
                that no algorithm can replicate.”
              </blockquote>
            </Reveal>

            <Reveal delay={460}>
              <p>
                Over fifteen years, her students have performed on stages across
                Mumbai, Navi Mumbai, Goa, Chennai, and Singapore, won
                national-level competitions, and — most significantly — presented
                their <em>Arangetrams</em>: the formal debut that marks a
                dancer&rsquo;s readiness to stand before an audience alone. That
                milestone, for Dipti, is the truest measure of her work.
              </p>
            </Reveal>

            <Reveal delay={520}>
              <p>
                For Dipti, learning has not stopped — and she believes it never
                will. Bharatanatyam, she says, is as deep as you are willing to
                dive into it. She continues to take lessons from her Guru,
                Acharya Malati Agneswaran, steadily working through the finer and
                more demanding aspects of the art. In this, she models for her
                students the most important lesson of the tradition: that the
                dancer, at every stage, remains a student first.
              </p>
            </Reveal>

            <Reveal delay={580}>
              <div className="pt-8 flex flex-wrap gap-4">
                <Link to="/curriculum" data-testid="guru-cta-curriculum" className="btn-primary">
                  Explore the curriculum <ArrowUpRight size={16} />
                </Link>
                <Link to="/contact" data-testid="guru-cta-contact" className="btn-outline">
                  Begin enquiry
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stage credits strip */}
      <section className="bg-[var(--surface)] section-y">
        <div className="container-x">
          <Reveal>
            <div className="divider-ornament overline">Students have performed at</div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
              {["Mumbai", "Navi Mumbai", "Goa", "Chennai", "Singapore"].map((city) => (
                <div
                  key={city}
                  className="font-display text-2xl sm:text-3xl text-[var(--ink)] py-6 border-y border-[var(--border)]"
                >
                  {city}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
