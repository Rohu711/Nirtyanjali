import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { COURSES, SITE, MEDIA } from "../lib/site";
import Reveal from "../components/site/Reveal";

export default function Curriculum() {
  return (
    <div data-testid="page-curriculum">
      {/* Header */}
      <section className="container-x pt-20 pb-10">
        <Reveal>
          <div className="overline">Curriculum &amp; Batches</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl text-[var(--ink)] leading-[1.02] max-w-4xl">
            A patient arc from first step to first stage.
          </h1>
        </Reveal>
      </section>

      {/* Split: Para left, Courses right */}
      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <p className="text-[var(--ink-soft)] text-lg leading-relaxed">
              The curriculum at Nrityanjali is structured but never mechanical. Each
              batch is small, each student is seen — and the syllabus moves at the
              pace the art demands rather than the pace the calendar imposes.
            </p>
            <p className="mt-6 text-[var(--ink-soft)] text-lg leading-relaxed">
              We offer both <em>group batches</em> and <em>private one-to-one</em>
              coaching, in-studio as well as online. A placeholder for the detailed
              syllabus document will live here; a printed copy is shared at the time
              of admission.
            </p>
            <div className="mt-10 grain overflow-hidden">
              <img
                src={MEDIA.curriculum}
                alt="Curriculum"
                className="w-full h-[40vh] object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-6">
            {COURSES.map((c, i) => (
              <Reveal key={c.code} delay={i * 100}>
                <article
                  data-testid={`course-${c.code}`}
                  className="border border-[var(--border)] bg-white/40 hover:bg-white/80 transition-colors duration-500 p-8 sm:p-10"
                >
                  <div className="flex items-baseline justify-between gap-4 flex-wrap">
                    <div className="overline text-[var(--gold-deep)]">{c.group}</div>
                    <div className="overline">{c.code}</div>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl mt-4 text-[var(--ink)]">
                    {c.name}
                  </h3>
                  <div className="mt-2 text-sm text-[var(--ink-soft)]">{c.duration}</div>
                  <p className="mt-5 text-[var(--ink-soft)] leading-relaxed">
                    {c.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section className="bg-[var(--surface)] section-y">
        <div className="container-x">
          <Reveal>
            <div className="divider-ornament overline">Admissions Open</div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-6 text-[var(--ink)] max-w-3xl">
              New batches at both our Kharghar studios.
            </h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {SITE.branches.map((b, i) => (
              <Reveal key={b.id} delay={i * 120}>
                <div className="bg-[var(--bg)] border border-[var(--border)] p-8 sm:p-10 h-full">
                  <div className="overline text-[var(--gold-deep)]">Branch</div>
                  <h3 className="font-display text-3xl mt-3 text-[var(--ink)]">{b.name}</h3>
                  <div className="mt-5 text-[var(--ink-soft)] text-sm leading-relaxed space-y-1">
                    {b.lines.map((l) => (
                      <div key={l}>{l}</div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link to="/contact" data-testid="curriculum-cta-enquire" className="btn-primary">
                Enquire about a batch <ArrowUpRight size={16} />
              </Link>
              <a href={SITE.phoneHref} data-testid="curriculum-cta-call" className="btn-outline">
                Call {SITE.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
