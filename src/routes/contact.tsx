import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Check, ArrowRight } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/SiteHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Get a Free Quote — Greenline Lawn & Landscape" },
      { name: "description", content: "Request a free, no-obligation landscaping quote. Most replies within 4 business hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <span className="eyebrow">Free Quote</span>
      <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl max-w-3xl">
        Let's talk about your yard.
      </h1>
      <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
        Fill out the form and we'll get back to you the same business day — usually within a few hours.
      </p>

      <div className="mt-12 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 card-soft p-7 sm:p-10">
          {sent ? (
            <div className="text-center py-12">
              <div className="h-14 w-14 rounded-full grid place-items-center text-white mx-auto" style={{ background: "var(--gradient-leaf)" }}>
                <Check className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display font-bold text-2xl">Thanks — we've got it.</h2>
              <p className="mt-2 text-muted-foreground">We'll be in touch within a few hours. Need help right now?</p>
              <a href={PHONE_HREF} className="mt-5 btn-primary"><Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}</a>
            </div>
          ) : (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name" name="name" placeholder="Jane Doe" required />
                <Field label="Phone" name="phone" type="tel" placeholder="(555) 123-4567" required />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
              <Field label="Property address" name="address" placeholder="123 Maple St, Oakdale" />
              <div>
                <label className="text-sm font-medium" htmlFor="service">What can we help with?</label>
                <select id="service" name="service" className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-3 outline-none focus:border-[color:var(--leaf)]">
                  <option>Weekly Lawn Care</option>
                  <option>Landscape Design / Install</option>
                  <option>Hardscaping / Patio</option>
                  <option>Tree & Shrub Care</option>
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="notes">Tell us about your yard (optional)</label>
                <textarea id="notes" name="notes" rows={4} className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-2.5 outline-none focus:border-[color:var(--leaf)]" placeholder="Lot size, what you're hoping for, ideal timeline…" />
              </div>
              <button type="submit" className="btn-primary w-full !py-3.5">
                Request my free quote <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-muted-foreground text-center">No spam, ever. We only contact you to schedule.</p>
            </form>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-5">
          <a href={PHONE_HREF} className="card-soft p-6 flex items-start gap-4 hover:-translate-y-0.5 transition">
            <div className="h-11 w-11 rounded-xl grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-leaf)" }}>
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Call us</div>
              <div className="font-semibold text-lg">{PHONE_DISPLAY}</div>
              <div className="text-xs text-muted-foreground mt-1">Mon–Fri 7a–6p · Sat 8a–2p</div>
            </div>
          </a>
          <a href="mailto:hello@greenline.example" className="card-soft p-6 flex items-start gap-4 hover:-translate-y-0.5 transition">
            <div className="h-11 w-11 rounded-xl grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-leaf)" }}>
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Email</div>
              <div className="font-semibold">hello@greenline.example</div>
            </div>
          </a>
          <div className="card-soft p-6 flex items-start gap-4">
            <div className="h-11 w-11 rounded-xl grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-leaf)" }}>
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Service area</div>
              <div className="font-semibold">Tri-County area</div>
              <div className="text-xs text-muted-foreground mt-1">Oakdale · Riverside · Westhaven · Lakefield</div>
            </div>
          </div>
          <div className="card-soft p-6 flex items-start gap-4">
            <div className="h-11 w-11 rounded-xl grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-leaf)" }}>
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Response time</div>
              <div className="font-semibold">Within 4 business hours</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={200}
        className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-3 outline-none focus:border-[color:var(--leaf)]"
      />
    </div>
  );
}
