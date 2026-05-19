import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail, Phone, X } from "lucide-react";
import type { SiteId } from "@/lib/sites";
import { SITES } from "@/lib/sites";

// ---------------------------------------------------------------------------
// Flow definitions
// ---------------------------------------------------------------------------

export type FieldType = "text" | "email" | "tel" | "number" | "date" | "time" | "textarea";

export interface FlowField {
  name: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  chips?: string[]; // pick-one quick chips that fill the input
  half?: boolean; // render two side-by-side
}

export interface FlowStep {
  title: string;
  subtitle?: string;
  fields: FlowField[];
}

export interface FlowConfig {
  id: SiteId;
  brand: string;
  cta: string;
  emoji?: string;
  accent: string; // CSS color for header pill (uses var())
  steps: FlowStep[];
  successTitle: (data: Record<string, string>) => string;
  successBody: (data: Record<string, string>) => string;
}

const FLOWS: Record<SiteId, FlowConfig> = {
  1: {
    id: 1,
    brand: "Greenline",
    cta: "Get your free quote",
    accent: "var(--leaf)",
    steps: [
      {
        title: "What needs work?",
        subtitle: "Pick everything that applies — we'll quote it together.",
        fields: [
          { name: "services", label: "Services", chips: ["Lawn care", "Landscape design", "Hardscaping", "Tree & shrub", "Irrigation", "Cleanup"], required: true },
          { name: "propertyType", label: "Property type", chips: ["Single home", "Townhouse", "Commercial", "HOA / Multi-unit"] },
        ],
      },
      {
        title: "Tell us about the property.",
        fields: [
          { name: "sqft", label: "Approx. lot size (sq ft)", type: "number", placeholder: "8000", required: true, half: true },
          { name: "zip", label: "ZIP code", placeholder: "00000", required: true, half: true },
          { name: "timeline", label: "When do you want it done?", chips: ["ASAP", "Within 2 weeks", "This month", "Just exploring"], required: true },
        ],
      },
      {
        title: "Where should we send your quote?",
        subtitle: "We'll text and email a written estimate within 24 hours.",
        fields: [
          { name: "name", label: "Full name", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", placeholder: "(555) 000-0000", required: true, half: true },
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true },
        ],
      },
    ],
    successTitle: (d) => `Quote on the way, ${firstName(d.name)}.`,
    successBody: (d) => `A written estimate for your ${d.services?.split(",")[0]?.toLowerCase() ?? "project"} will land in ${d.email} within 24 hours. We'll text ${d.phone} to confirm the walkthrough.`,
  },
  2: {
    id: 2,
    brand: "Ironclad Barber Co.",
    cta: "Book your chair",
    accent: "var(--leaf)",
    steps: [
      {
        title: "What're we doing today?",
        fields: [
          { name: "service", label: "Service", chips: ["Signature cut · $42", "Skin fade · $48", "Beard sculpt · $28", "Straight razor shave · $55", "Cut + beard · $65", "Father & son · $70"], required: true },
        ],
      },
      {
        title: "Pick your barber.",
        subtitle: "Or let us match you with the next available chair.",
        fields: [
          { name: "stylist", label: "Stylist", chips: ["Marcus (owner)", "Diego", "Theo", "Jules", "First available"], required: true },
        ],
      },
      {
        title: "When works?",
        fields: [
          { name: "date", label: "Date", type: "date", required: true, half: true },
          { name: "time", label: "Time", type: "time", required: true, half: true },
        ],
      },
      {
        title: "Lock it in.",
        subtitle: "We'll text a confirmation and a reminder the morning of.",
        fields: [
          { name: "name", label: "Name", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "email", label: "Email", type: "email", required: true },
        ],
      },
    ],
    successTitle: (d) => `You're booked, ${firstName(d.name)}.`,
    successBody: (d) => `${d.service?.split(" · ")[0]} with ${d.stylist} on ${d.date} at ${d.time}. Confirmation sent to ${d.email} — see you in the chair.`,
  },
  3: {
    id: 3,
    brand: "Maison Café & Kitchen",
    cta: "Reserve your table",
    accent: "var(--leaf)",
    steps: [
      {
        title: "Party of how many?",
        fields: [
          { name: "party", label: "Guests", chips: ["1", "2", "3", "4", "5", "6", "7+"], required: true },
        ],
      },
      {
        title: "When would you like to dine?",
        fields: [
          { name: "date", label: "Date", type: "date", required: true, half: true },
          { name: "time", label: "Time", type: "time", required: true, half: true },
          { name: "occasion", label: "Occasion (optional)", chips: ["Just dinner", "Birthday", "Anniversary", "Date night", "Work meeting"] },
        ],
      },
      {
        title: "Who should we hold the table for?",
        fields: [
          { name: "name", label: "Name", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "notes", label: "Anything we should know?", type: "textarea", placeholder: "Allergies, seating preferences…" },
        ],
      },
    ],
    successTitle: (d) => `Table held, ${firstName(d.name)}.`,
    successBody: (d) => `${d.party} guests on ${d.date} at ${d.time}. Confirmation sent to ${d.email}. We'll text ${d.phone} an hour before — looking forward to having you.`,
  },
  4: {
    id: 4,
    brand: "Northbridge Home Remodeling",
    cta: "Schedule your free estimate",
    accent: "var(--leaf)",
    steps: [
      {
        title: "What are you remodeling?",
        fields: [
          { name: "project", label: "Project type", chips: ["Kitchen", "Primary bath", "Roof replacement", "Whole-home", "Addition", "Basement / ADU"], required: true },
        ],
      },
      {
        title: "Scope & budget.",
        subtitle: "Ballpark only — we'll refine it on the walkthrough.",
        fields: [
          { name: "scope", label: "Scope", chips: ["Refresh / cosmetic", "Mid renovation", "Full gut", "Not sure yet"], required: true },
          { name: "budget", label: "Budget range", chips: ["Under $25k", "$25k – $75k", "$75k – $150k", "$150k+", "Want guidance"], required: true },
        ],
      },
      {
        title: "When would you like to start?",
        fields: [
          { name: "timeline", label: "Timeline", chips: ["In the next month", "1–3 months", "3–6 months", "Just planning"], required: true },
          { name: "address", label: "Project address", placeholder: "Street, City", required: true },
        ],
      },
      {
        title: "Where should we send the estimate?",
        subtitle: "We'll call to schedule the free in-home walkthrough.",
        fields: [
          { name: "name", label: "Name", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "email", label: "Email", type: "email", required: true },
        ],
      },
    ],
    successTitle: (d) => `Walkthrough requested, ${firstName(d.name)}.`,
    successBody: (d) => `A licensed project manager will call ${d.phone} to schedule your free ${d.project?.toLowerCase()} walkthrough. Detailed estimate will follow at ${d.email} within 48 hours of the visit.`,
  },
  5: {
    id: 5,
    brand: "Avery Sinclair Real Estate",
    cta: "Get your home valuation",
    accent: "var(--leaf)",
    steps: [
      {
        title: "What's the address?",
        subtitle: "We pull comps, recent sales, and a 90-day pricing strategy.",
        fields: [
          { name: "address", label: "Property address", placeholder: "Street, City, State", required: true },
        ],
      },
      {
        title: "The basics.",
        fields: [
          { name: "beds", label: "Bedrooms", type: "number", placeholder: "3", required: true, half: true },
          { name: "baths", label: "Bathrooms", type: "number", placeholder: "2", required: true, half: true },
          { name: "sqft", label: "Square feet", type: "number", placeholder: "2400", required: true, half: true },
          { name: "year", label: "Year built (approx.)", type: "number", placeholder: "1998", half: true },
        ],
      },
      {
        title: "When might you sell?",
        fields: [
          { name: "timeline", label: "Timeline", chips: ["This month", "1–3 months", "3–6 months", "6–12 months", "Just curious"], required: true },
          { name: "condition", label: "Condition", chips: ["Move-in ready", "Light updates needed", "Major work", "Not sure"] },
        ],
      },
      {
        title: "Where should we send the valuation?",
        subtitle: "Confidential. No spam. 24-hour turnaround.",
        fields: [
          { name: "name", label: "Full name", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "email", label: "Email", type: "email", required: true },
        ],
      },
    ],
    successTitle: (d) => `Valuation requested, ${firstName(d.name)}.`,
    successBody: (d) => `Avery is preparing a confidential CMA for ${d.address}. You'll receive it at ${d.email} within 24 hours, with a follow-up call to ${d.phone}.`,
  },
  6: {
    id: 6,
    brand: "Northrow",
    cta: "Tell us about your business",
    accent: "var(--leaf)",
    steps: [
      {
        title: "What kind of business is it?",
        fields: [
          { name: "businessType", label: "Type", chips: ["Service business", "Restaurant / Café", "Retail", "Professional services", "Other"], required: true },
          { name: "businessName", label: "Business name", required: true },
        ],
      },
      {
        title: "What do you need?",
        fields: [
          { name: "need", label: "Project", chips: ["New website", "Redesign", "Just a refresh", "Not sure — let's talk"], required: true },
          { name: "budget", label: "Rough budget", chips: ["Under $2k", "$2k – $5k", "$5k – $10k", "$10k+", "Need guidance"] },
        ],
      },
      {
        title: "Where do we send the proposal?",
        subtitle: "We reply within one business day — no sales script.",
        fields: [
          { name: "name", label: "Your name", required: true, half: true },
          { name: "email", label: "Email", type: "email", required: true, half: true },
          { name: "notes", label: "Anything we should know?", type: "textarea", placeholder: "Links to current site, inspiration, goals…" },
        ],
      },
    ],
    successTitle: (d) => `Got it, ${firstName(d.name)}.`,
    successBody: (d) => `We're putting together a proposal for ${d.businessName}. It'll arrive at ${d.email} within one business day.`,
  },
};

function firstName(full?: string) {
  if (!full) return "friend";
  return full.trim().split(/\s+/)[0];
}

// ---------------------------------------------------------------------------
// Context + provider
// ---------------------------------------------------------------------------

interface LeadFlowCtx {
  open: (siteId: SiteId) => void;
  close: () => void;
}

const Ctx = createContext<LeadFlowCtx | null>(null);

export function useLeadFlow() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLeadFlow must be inside LeadFlowProvider");
  return ctx;
}

export function LeadFlowProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<SiteId | null>(null);
  const open = useCallback((id: SiteId) => setActiveId(id), []);
  const close = useCallback(() => setActiveId(null), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  // Global CTA interceptor: any anchor with one of these hrefs opens the flow
  // for the current site. Keeps existing markup unchanged.
  useEffect(() => {
    const triggers = new Set([
      "#contact", "#book", "#reserve", "#estimate", "#valuation", "#quote", "/contact",
    ]);
    const handler = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const link = target.closest("a") as HTMLAnchorElement | null;
      if (!link) return;
      const raw = link.getAttribute("href");
      if (!raw) return;
      if (!triggers.has(raw)) return;
      e.preventDefault();
      // resolve site from current pathname
      const path = typeof window !== "undefined" ? window.location.pathname : "/";
      let siteId: SiteId = 1;
      if (path.startsWith("/w2")) siteId = 2;
      else if (path.startsWith("/w3")) siteId = 3;
      else if (path.startsWith("/w4")) siteId = 4;
      else if (path.startsWith("/w5")) siteId = 5;
      else if (path.startsWith("/w6")) siteId = 6;
      setActiveId(siteId);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <Ctx.Provider value={value}>
      {children}
      {activeId !== null && <LeadFlowModal flow={FLOWS[activeId]} onClose={close} />}
    </Ctx.Provider>
  );
}

// ---------------------------------------------------------------------------
// Modal
// ---------------------------------------------------------------------------

function LeadFlowModal({ flow, onClose }: { flow: FlowConfig; onClose: () => void }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const site = SITES[flow.id];

  const step = flow.steps[stepIdx];
  const isLast = stepIdx === flow.steps.length - 1;
  const progress = ((stepIdx + (done ? 1 : 0)) / flow.steps.length) * 100;

  // ESC to close, lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const canAdvance = step.fields.every(
    (f) => !f.required || (data[f.name] && data[f.name].trim().length > 0)
  );

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (!canAdvance) return;
    if (!isLast) {
      setStepIdx((i) => i + 1);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 1200);
  }

  function setField(name: string, value: string) {
    setData((d) => ({ ...d, [name]: value }));
  }

  function toggleChip(field: FlowField, value: string) {
    if (field.name === "services") {
      // multi-select for services-like fields
      const current = (data[field.name] || "").split(",").map((s) => s.trim()).filter(Boolean);
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      setField(field.name, next.join(", "));
    } else {
      setField(field.name, value);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full sm:max-w-xl bg-card text-card-foreground rounded-t-3xl sm:rounded-3xl shadow-2xl border border-border overflow-hidden flex flex-col max-h-[92vh] ${site.themeClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-semibold" style={{ color: flow.accent }}>
                {flow.brand}
              </div>
              <div className="mt-1 text-lg font-semibold">{flow.cta}</div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-full p-2 hover:bg-accent transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Progress */}
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%`, background: flow.accent }}
              />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground tabular-nums">
              {done ? flow.steps.length : stepIdx + 1} / {flow.steps.length}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 overflow-y-auto">
          {done ? (
            <SuccessView flow={flow} data={data} onClose={onClose} />
          ) : submitting ? (
            <div className="py-14 flex flex-col items-center justify-center text-center">
              <Loader2 className="h-10 w-10 animate-spin" style={{ color: flow.accent }} />
              <p className="mt-5 font-semibold">Sending your request…</p>
              <p className="mt-1 text-sm text-muted-foreground">One moment.</p>
            </div>
          ) : (
            <form onSubmit={handleNext} className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{step.title}</h2>
                {step.subtitle && <p className="mt-2 text-sm text-muted-foreground">{step.subtitle}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {step.fields.map((f) => (
                  <FieldRow
                    key={f.name}
                    field={f}
                    value={data[f.name] || ""}
                    onChange={(v) => setField(f.name, v)}
                    onChip={(v) => toggleChip(f, v)}
                    accent={flow.accent}
                  />
                ))}
              </div>

              {/* Nav */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  disabled={stepIdx === 0}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <button
                  type="submit"
                  disabled={!canAdvance}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: canAdvance ? "var(--gradient-leaf)" : "var(--muted)",
                    color: canAdvance ? "var(--leaf-foreground)" : "var(--muted-foreground)",
                    boxShadow: canAdvance ? "var(--shadow-glow)" : undefined,
                  }}
                >
                  {isLast ? "Send request" : "Continue"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function FieldRow({
  field,
  value,
  onChange,
  onChip,
  accent,
}: {
  field: FlowField;
  value: string;
  onChange: (v: string) => void;
  onChip: (v: string) => void;
  accent: string;
}) {
  const span = field.half ? "col-span-2 sm:col-span-1" : "col-span-2";
  const selected = (val: string) => {
    if (field.name === "services") {
      return value.split(",").map((s) => s.trim()).includes(val);
    }
    return value === val;
  };

  return (
    <label className={`${span} block`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {field.label}
        {field.required && <span style={{ color: accent }}> *</span>}
      </span>

      {field.chips ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {field.chips.map((c) => {
            const isOn = selected(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => onChip(c)}
                className="px-3.5 py-2 rounded-full text-sm border transition"
                style={
                  isOn
                    ? { background: accent, color: "var(--leaf-foreground)", borderColor: accent }
                    : { borderColor: "var(--border)", background: "var(--card)" }
                }
              >
                {c}
              </button>
            );
          })}
        </div>
      ) : field.type === "textarea" ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
          placeholder={field.placeholder}
          className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground transition"
        />
      ) : (
        <input
          type={field.type || "text"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
          placeholder={field.placeholder}
          className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground transition"
        />
      )}
    </label>
  );
}

function SuccessView({
  flow,
  data,
  onClose,
}: {
  flow: FlowConfig;
  data: Record<string, string>;
  onClose: () => void;
}) {
  const ref = `${flow.brand.replace(/\W/g, "").slice(0, 4).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  const site = SITES[flow.id];

  return (
    <div className="py-4 text-center">
      <div
        className="mx-auto h-14 w-14 rounded-full grid place-items-center"
        style={{ background: flow.accent, color: "var(--leaf-foreground)" }}
      >
        <CheckCircle2 className="h-7 w-7" />
      </div>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight">{flow.successTitle(data)}</h2>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{flow.successBody(data)}</p>

      <div className="mt-6 rounded-2xl border border-border bg-secondary/60 p-4 text-left text-sm">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Confirmation #</span>
          <span className="font-mono font-semibold text-foreground">{ref}</span>
        </div>
        <div className="mt-3 pt-3 border-t border-border space-y-1.5">
          {data.email && (
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> {data.email}</div>
          )}
          {data.phone && (
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> {data.phone}</div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
        {site.phoneHref && (
          <a
            href={site.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border border-border hover:bg-accent transition"
          >
            <Phone className="h-4 w-4" /> Call now
          </a>
        )}
        <button
          onClick={onClose}
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          style={{ background: "var(--gradient-leaf)", color: "var(--leaf-foreground)" }}
        >
          Done
        </button>
      </div>
    </div>
  );
}
