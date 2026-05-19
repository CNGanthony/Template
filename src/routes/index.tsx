import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Check, Star, Leaf, Trees, Hammer, Sprout, ShieldCheck, Clock, MapPin, ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import crew from "@/assets/crew.jpg";
import patio from "@/assets/patio.jpg";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/SiteHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Greenline Lawn & Landscape — Free Quotes, Trusted Local Pros" },
      { name: "description", content: "Professional lawn care, landscape design, and hardscaping in the Tri-County area. Licensed, insured, and 500+ five-star reviews. Call (555) 240-7833." },
      { property: "og:image", content: hero },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Leaf, title: "Weekly Lawn Care", desc: "Mowing, edging, blowing — every visit, same crew, same day each week." },
  { icon: Sprout, title: "Landscape Design", desc: "Plant beds, sod, mulch & seasonal color planned for your light and soil." },
  { icon: Hammer, title: "Hardscaping", desc: "Paver patios, walkways, retaining walls and fire pits built to last." },
  { icon: Trees, title: "Tree & Shrub Care", desc: "Pruning, trimming, removal, and seasonal fertilization programs." },
];

const reviews = [
  { name: "Sarah M.", area: "Oakdale", text: "Greenline transformed our front yard in two days. The crew was punctual, polite, and the price matched the quote exactly.", rating: 5 },
  { name: "David K.", area: "Riverside", text: "We've used them for three years. The lawn has never looked better and we never have to chase them — they just show up.", rating: 5 },
  { name: "Priya R.", area: "Westhaven", text: "Got three quotes for a paver patio. Greenline was the most thorough and the only one who walked the yard with us. Beautiful work.", rating: 5 },
];

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pt-10 md:pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--leaf)]" />
              Serving the Tri-County area since 2009
            </span>
            <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              A lawn you're proud of.<br />
              <span className="text-[color:var(--leaf)]">Without lifting a finger.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Reliable lawn care, landscape design, and hardscaping from a local crew that shows up on time — every time. Free, same-day quotes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className="btn-primary">
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <Link to="/contact" className="btn-outline">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[color:var(--leaf)]" /> Licensed & Insured</div>
              <div className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-[color:var(--sun)] text-[color:var(--sun)]" /> 4.9 · 500+ reviews</div>
              <div className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[color:var(--leaf)]" /> Same-day quotes</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-[color:var(--leaf)]/10 blur-2xl" aria-hidden />
            <img
              src={hero}
              alt="Beautifully landscaped front yard with green lawn and flower beds"
              width={1600}
              height={1200}
              className="relative rounded-3xl shadow-[var(--shadow-glow)] w-full h-auto object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden sm:block card-soft px-5 py-4">
              <div className="text-xs text-muted-foreground">This week</div>
              <div className="font-display font-bold text-lg">37 yards serviced</div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-5 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              ["15+", "Years local"],
              ["500+", "Happy yards"],
              ["4.9★", "Google rating"],
              ["100%", "Satisfaction guarantee"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display font-bold text-2xl md:text-3xl text-[color:var(--leaf)]">{n}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">What we do</span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">Everything outside your front door.</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            One trusted crew for the whole property — no juggling subcontractors, no surprises.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div key={s.title} className="card-soft p-6 group hover:-translate-y-1 transition">
              <div className="h-11 w-11 rounded-xl grid place-items-center text-white mb-4" style={{ background: "var(--gradient-leaf)" }}>
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--leaf)]">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section id="gallery" className="bg-secondary/30 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="eyebrow">Before & After</span>
              <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">Real yards. Real transformations.</h2>
            </div>
            <Link to="/contact" className="btn-outline">Get yours done <ArrowRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-5">
            <figure className="card-soft overflow-hidden">
              <div className="relative">
                <img src={before} alt="Front yard before landscaping — overgrown and patchy" width={1200} height={900} loading="lazy" className="w-full h-72 object-cover" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-card text-foreground border border-border">BEFORE</span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-semibold">Overgrown front yard</h3>
                <p className="text-sm text-muted-foreground mt-1">Patchy lawn, untrimmed beds, no curb appeal.</p>
              </figcaption>
            </figure>
            <figure className="card-soft overflow-hidden">
              <div className="relative">
                <img src={after} alt="Front yard after landscaping — lush green lawn with clean edges" width={1200} height={900} loading="lazy" className="w-full h-72 object-cover" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white border-0" style={{ background: "var(--gradient-leaf)" }}>AFTER</span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-semibold">Full restoration · 3 days</h3>
                <p className="text-sm text-muted-foreground mt-1">Fresh sod, mulch beds, edge work, and trimmed shrubs.</p>
              </figcaption>
            </figure>
            <figure className="card-soft overflow-hidden md:col-span-2">
              <img src={patio} alt="New paver patio with lighting and lush plantings" width={1200} height={900} loading="lazy" className="w-full h-80 object-cover" />
              <figcaption className="p-5 flex flex-wrap justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Paver patio with low-voltage lighting</h3>
                  <p className="text-sm text-muted-foreground mt-1">Westhaven · 320 sq ft · built in 9 days</p>
                </div>
                <Link to="/contact" className="text-sm font-semibold text-[color:var(--leaf)] inline-flex items-center gap-1 self-end">
                  Start your project <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-5 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img src={crew} alt="Greenline crew member mowing a lawn" width={1200} height={1500} loading="lazy" className="rounded-3xl w-full h-auto object-cover shadow-[var(--shadow-soft)]" />
        </div>
        <div>
          <span className="eyebrow">Why homeowners choose us</span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">A neighbor, not a chain.</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We're a small, owner-led team. You'll know your crew by name and they'll know your yard better than you do.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Same crew, same day every week — never a guess.",
              "Upfront pricing. No hidden fees, ever.",
              "Fully licensed, bonded, and $2M insured.",
              "100% satisfaction guarantee or we make it right.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 h-5 w-5 rounded-full grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-leaf)" }}>
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="btn-primary"><Phone className="h-4 w-4" /> Call Now</a>
            <Link to="/about" className="btn-outline">Meet the team</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/30 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">Reviews</span>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">500+ five-star neighbors.</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {reviews.map((r) => (
              <blockquote key={r.name} className="card-soft p-6 flex flex-col">
                <div className="flex gap-0.5 text-[color:var(--sun)]">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-foreground/90">"{r.text}"</p>
                <footer className="mt-5 pt-5 border-t border-border text-sm">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {r.area}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
        <div className="rounded-3xl overflow-hidden grid lg:grid-cols-2" style={{ background: "var(--gradient-leaf)" }}>
          <div className="p-8 sm:p-12 text-white">
            <h2 className="font-display font-bold text-3xl md:text-4xl">Get your free quote in under 2 minutes.</h2>
            <p className="mt-3 text-white/85 max-w-md">
              Tell us about your yard. Most quotes go out the same day — no pressure, no door-to-door sales.
            </p>
            <ul className="mt-6 space-y-2 text-white/90 text-sm">
              <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5" /> Free, no-obligation estimate</li>
              <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5" /> Response within 4 business hours</li>
              <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5" /> Local, licensed crew</li>
            </ul>
            <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-2 bg-white text-[color:var(--leaf)] rounded-full px-5 py-3 font-semibold">
              <Phone className="h-4 w-4" /> Or call {PHONE_DISPLAY}
            </a>
          </div>
          <div className="bg-card p-8 sm:p-10">
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function QuoteForm() {
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        alert("Thanks! We'll be in touch shortly.");
        form.reset();
      }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name" name="name" placeholder="Jane Doe" required />
        <Field label="Phone" name="phone" type="tel" placeholder="(555) 123-4567" required />
      </div>
      <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
      <div>
        <label className="text-sm font-medium" htmlFor="service">Service</label>
        <select id="service" name="service" className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-3 outline-none focus:border-[color:var(--leaf)]">
          <option>Weekly Lawn Care</option>
          <option>Landscape Design</option>
          <option>Hardscaping / Patio</option>
          <option>Tree & Shrub Care</option>
          <option>Other / Not sure</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="notes">Tell us about your yard</label>
        <textarea id="notes" name="notes" rows={3} className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-2.5 outline-none focus:border-[color:var(--leaf)]" placeholder="Approx. size, what you're hoping for, timeline…" />
      </div>
      <button type="submit" className="btn-primary w-full !py-3.5">
        Request my free quote <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-xs text-muted-foreground text-center">No spam. No upsells. We only call to schedule.</p>
    </form>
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
        className="mt-1.5 w-full rounded-xl border border-input bg-card px-3 py-3 outline-none focus:border-[color:var(--leaf)]"
      />
    </div>
  );
}
