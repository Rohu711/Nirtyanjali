import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Phone, MapPin, ArrowUpRight, Instagram, Facebook, Globe } from "lucide-react";
import { SITE } from "../lib/site";
import Reveal from "../components/site/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const empty = { name: "", email: "", phone: "", interest: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please share your name, email and a short message.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        interest: form.interest.trim() || null,
        message: form.message.trim(),
      });
      toast.success("Thank you — we will be in touch shortly.");
      setForm(empty);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Could not send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="page-contact">
      <section className="container-x pt-20 pb-10">
        <Reveal>
          <div className="overline">Contact</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl text-[var(--ink)] leading-[1.02] max-w-4xl">
            Visit a studio. Or send a quiet note.
          </h1>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: details */}
          <div className="lg:col-span-5 space-y-12">
            <Reveal>
              <div>
                <div className="overline">Speak with us</div>
                <a
                  href={SITE.phoneHref}
                  data-testid="contact-phone"
                  className="mt-4 inline-flex items-center gap-3 font-display text-3xl sm:text-4xl text-[var(--ink)] link-underline"
                >
                  <Phone size={20} className="text-[var(--gold-deep)]" />
                  {SITE.phone}
                </a>
                <div className="mt-3">
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-whatsapp"
                    className="text-sm text-[var(--ink-soft)] link-underline inline-flex items-center gap-1"
                  >
                    Message on WhatsApp <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div>
                <div className="overline mb-6">Studios in Kharghar</div>
                <div className="space-y-8">
                  {SITE.branches.map((b) => (
                    <div key={b.id} data-testid={`contact-branch-${b.id}`} className="flex gap-4">
                      <MapPin size={18} className="mt-1 shrink-0 text-[var(--gold-deep)]" />
                      <div>
                        <div className="font-display text-xl text-[var(--ink)]">{b.name}</div>
                        <div className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed space-y-0.5">
                          {b.lines.map((l) => (
                            <div key={l}>{l}</div>
                          ))}
                        </div>
                        <a
                          href={`https://www.google.com/maps/search/${encodeURIComponent(b.lines.join(", "))}`}
                          target="_blank"
                          rel="noreferrer"
                          data-testid={`contact-map-${b.id}`}
                          className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-widest link-underline text-[var(--ink)]"
                        >
                          View on map <ArrowUpRight size={12} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Online presence */}
            <Reveal delay={180}>
              <div className="border-t border-[var(--border)] pt-10">
                <div className="overline">For recent updates, follow us</div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-instagram"
                    aria-label="Instagram"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-all duration-300 text-sm"
                  >
                    <Instagram size={16} /> Instagram
                  </a>
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-facebook"
                    aria-label="Facebook"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-all duration-300 text-sm"
                  >
                    <Facebook size={16} /> Facebook
                  </a>
                </div>
                <p className="mt-4 text-xs text-[var(--ink-soft)] tracking-wide">
                  {SITE.instagramHandle}
                </p>

                <div className="mt-8 flex items-start gap-3 text-sm text-[var(--ink-soft)]">
                  <Globe size={16} className="mt-0.5 shrink-0 text-[var(--gold-deep)]" />
                  <div>
                    <div className="overline text-[var(--gold-deep)]">Website</div>
                    <div
                      data-testid="contact-website"
                      className="mt-1 font-display text-lg text-[var(--ink)] break-all"
                    >
                      {typeof window !== "undefined" ? window.location.host : ""}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal className="lg:col-span-7" delay={150}>
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="bg-white/50 border border-[var(--border)] p-8 sm:p-12 space-y-7"
            >
              <div className="overline">Enquiry</div>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
                Tell us about the dancer.
              </h2>

              <div className="form-field">
                <label htmlFor="c-name">Name</label>
                <input
                  id="c-name"
                  data-testid="contact-input-name"
                  type="text"
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-7">
                <div className="form-field">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    data-testid="contact-input-email"
                    type="email"
                    value={form.email}
                    onChange={onChange("email")}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-phone">Phone (optional)</label>
                  <input
                    id="c-phone"
                    data-testid="contact-input-phone"
                    type="tel"
                    value={form.phone}
                    onChange={onChange("phone")}
                    placeholder="+91 ..."
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="c-interest">Interested in</label>
                <select
                  id="c-interest"
                  data-testid="contact-input-interest"
                  value={form.interest}
                  onChange={onChange("interest")}
                >
                  <option value="">Select a course</option>
                  <option>Standard — 7 Year Batch Course</option>
                  <option>Intermediate &amp; Advanced</option>
                  <option>Private — Short Term / Competitions</option>
                  <option>Other / Not sure yet</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  data-testid="contact-input-message"
                  rows={5}
                  value={form.message}
                  onChange={onChange("message")}
                  placeholder="Age of the dancer, prior experience, preferred branch, timings..."
                  required
                />
              </div>

              <button
                type="submit"
                data-testid="contact-submit"
                disabled={submitting}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending…" : "Send enquiry"} <ArrowUpRight size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
