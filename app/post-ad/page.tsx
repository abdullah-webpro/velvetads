"use client";
import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import { searchLocations } from "@/lib/world-data";
import { useRouter } from "next/navigation";

const CATEGORIES = ["Women", "Men", "Trans", "Couples", "Massage", "Fetish", "BDSM", "Webcam", "Other"];
const SERVICE_TAGS = ["GFE","Dinner Dates","Travel","Massage","BDSM","Fetish","Webcam","Couples","Overnight","Outcall","Incall","Role Play","Dominatrix","Submissive","Sensual","Tantric","Fantasy"];
const PRICE_UNITS = ["hr", "session", "night", "day", "week"];

const PLANS = [
  { id: "basic", name: "Standard", price: "Free", sub: "Get started",
    features: ["1 photo", "30-day listing", "Standard placement", "Basic stats"],
    accent: "rgba(255,255,255,0.16)" },
  { id: "featured", name: "Featured", price: "$14.99", sub: "Most popular",
    features: ["5 photos", "60-day listing", "Homepage feature", "Highlighted listing", "Advanced stats"],
    accent: "rgba(255,31,78,0.5)", popular: true },
  { id: "vip", name: "VIP Elite", price: "$29.99", sub: "Maximum exposure",
    features: ["Unlimited photos", "90-day listing", "Top placement always", "VIP gold badge", "Priority support", "Verified tick"],
    accent: "rgba(212,168,67,0.4)" },
];

export default function PostAdPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState("featured");
  const [locQuery, setLocQuery] = useState("");
  const [locResults, setLocResults] = useState<ReturnType<typeof searchLocations>>([]);
  const [showLocDrop, setShowLocDrop] = useState(false);
  const locRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({
    title: "", category: "", age: "", description: "",
    price: "", priceUnit: "hr", location: "", phone: "",
    email: "", website: "", availability: "",
    tags: [] as string[],
  });

  const set = (k: string, v: string) => setForm(f => ({...f, [k]: v}));

  const toggleTag = (t: string) =>
    setForm(f => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter(x => x !== t) : [...f.tags, t] }));

  useEffect(() => {
    if (locQuery.length >= 2) { setLocResults(searchLocations(locQuery)); setShowLocDrop(true); }
    else { setLocResults([]); setShowLocDrop(false); }
  }, [locQuery]);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (locRef.current && !locRef.current.contains(e.target as Node)) setShowLocDrop(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(s => s + 1); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    router.push("/dashboard");
  };

  const STEPS = ["Ad Details", "Photos", "Select Plan"];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <span className="section-label">Create Listing</span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-1 mb-2" style={{ color: "var(--tx1)" }}>
            Post Your Ad
          </h1>
          <p style={{ color: "var(--tx2)", fontSize: "0.875rem" }}>Reach thousands of verified visitors worldwide.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center mb-8 relative">
          <div className="absolute top-4 left-4 right-4 h-px" style={{ background: "rgba(255,255,255,0.11)" }} />
          <div className="absolute top-4 left-4 h-px transition-all duration-500"
            style={{ background: "linear-gradient(90deg, #ff1f4e, #d4a843)", width: `${((step - 1) / 2) * 100}%`, right: "auto" }} />
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col items-center relative z-10">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300"
                style={{
                  background: i + 1 <= step ? "linear-gradient(135deg, #ff1f4e, #c4002f)" : "var(--bg2)",
                  border: i + 1 <= step ? "none" : "1px solid rgba(255,255,255,0.16)",
                  color: i + 1 <= step ? "white" : "var(--tx3)",
                  boxShadow: i + 1 === step ? "0 0 20px rgba(255,31,78,0.5)" : "none",
                }}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span className="text-[10px] mt-1.5 font-mono tracking-wide hidden sm:block"
                style={{ color: i + 1 === step ? "var(--brand)" : "var(--tx3)" }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-2xl overflow-hidden"
          style={{ background: "rgba(13,16,24,0.9)", border: "1px solid rgba(255,255,255,0.11)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }}>
          <div className="h-0.5" style={{ background: "linear-gradient(90deg, transparent, var(--brand), var(--gold), transparent)" }} />

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold mb-1" style={{ color: "var(--tx1)" }}>Ad Details</h2>
                  <p className="text-sm" style={{ color: "var(--tx2)" }}>Fill in the details of your listing.</p>
                </div>

                {/* Title */}
                <div>
                  <label className="block section-label mb-2">Ad Title *</label>
                  <input type="text" required value={form.title} onChange={e => set("title", e.target.value)}
                    placeholder="e.g. Sophia — Elite Companion in NYC"
                    className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm" />
                  <div className="flex justify-end mt-1">
                    <span className="font-mono text-[9px]" style={{ color: form.title.length > 80 ? "var(--brand)" : "var(--tx3)" }}>
                      {form.title.length}/100
                    </span>
                  </div>
                </div>

                {/* Category + Age */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block section-label mb-2">Category *</label>
                    <select required value={form.category} onChange={e => set("category", e.target.value)}
                      className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm appearance-none cursor-pointer">
                      <option value="">Select...</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block section-label mb-2">Your Age * <span className="normal-case font-normal" style={{color:"var(--tx3)"}}>(min 18)</span></label>
                    <input type="number" required min="18" max="99" value={form.age}
                      onChange={e => set("age", e.target.value)} placeholder="18+"
                      className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm" />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block section-label mb-2">Description *</label>
                  <textarea required value={form.description} onChange={e => set("description", e.target.value)}
                    placeholder="Describe yourself, your services, and what makes you unique..." rows={5}
                    className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm resize-none" />
                  <div className="flex justify-end mt-1">
                    <span className="font-mono text-[9px]" style={{ color: "var(--tx3)" }}>{form.description.length}/2000</span>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <label className="block section-label mb-3">Services Offered</label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_TAGS.map(t => (
                      <button key={t} type="button" onClick={() => toggleTag(t)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                        style={{
                          background: form.tags.includes(t) ? "rgba(255,31,78,0.12)" : "rgba(255,255,255,0.03)",
                          border: form.tags.includes(t) ? "1px solid rgba(255,31,78,0.35)" : "1px solid rgba(255,255,255,0.08)",
                          color: form.tags.includes(t) ? "var(--brand)" : "var(--tx3)",
                        }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="block section-label mb-2">Rate</label>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm" style={{ color: "var(--tx3)" }}>$</span>
                      <input type="number" min="0" value={form.price} onChange={e => set("price", e.target.value)}
                        placeholder="0" className="velvet-input w-full pl-8 pr-4 py-3.5 rounded-xl text-sm" />
                    </div>
                    <select value={form.priceUnit} onChange={e => set("priceUnit", e.target.value)}
                      className="velvet-input px-4 py-3.5 rounded-xl text-sm appearance-none cursor-pointer">
                      {PRICE_UNITS.map(u => <option key={u} value={u}>/ {u}</option>)}
                    </select>
                  </div>
                </div>

                {/* Location */}
                <div ref={locRef} className="relative">
                  <label className="block section-label mb-2">Location *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm" style={{ color: "var(--tx3)" }}>📍</span>
                    <input type="text" required value={locQuery}
                      onChange={e => { setLocQuery(e.target.value); set("location", e.target.value); }}
                      onFocus={() => locQuery.length >= 2 && setShowLocDrop(true)}
                      placeholder="Search city, state, country..."
                      className="velvet-input w-full pl-10 pr-4 py-3.5 rounded-xl text-sm" />
                  </div>
                  {showLocDrop && locResults.length > 0 && (
                    <div className="location-dropdown">
                      {locResults.map((r, i) => (
                        <div key={i} className="location-item"
                          onClick={() => { setLocQuery(`${r.city}, ${r.state}, ${r.country}`); set("location", `${r.city}, ${r.state}, ${r.country}`); setShowLocDrop(false); }}>
                          <span>{r.flag}</span>
                          <div>
                            <div className="text-xs font-medium" style={{ color: "var(--tx1)" }}>{r.city}</div>
                            <div className="text-[10px]" style={{ color: "var(--tx3)" }}>{r.state}, {r.country}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block section-label mb-2">Phone</label>
                    <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                      placeholder="+1 555 000 0000" className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block section-label mb-2">Email</label>
                    <input type="email" value={form.email} onChange={e => set("email", e.target.value)}
                      placeholder="contact@email.com" className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm" />
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <label className="block section-label mb-2">Availability</label>
                  <input type="text" value={form.availability} onChange={e => set("availability", e.target.value)}
                    placeholder="e.g. Mon-Fri 10am-10pm, weekends by appointment"
                    className="velvet-input w-full px-4 py-3.5 rounded-xl text-sm" />
                </div>

                {/* Legal notice */}
                <div className="rounded-xl p-4" style={{ background: "rgba(255,31,78,0.05)", border: "1px solid rgba(255,31,78,0.15)" }}>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--tx3)" }}>
                    <span style={{ color: "var(--brand)" }}>⚠ Legal notice:</span> By posting, you confirm all persons depicted are 18+, content is legal in your jurisdiction, and you accept full responsibility for this listing.
                  </p>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold mb-1" style={{ color: "var(--tx1)" }}>Upload Photos</h2>
                  <p className="text-sm" style={{ color: "var(--tx2)" }}>Ads with photos get 5× more responses.</p>
                </div>

                <div className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 group"
                  style={{ borderColor: "rgba(255,255,255,0.11)" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,31,78,0.4)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.11)")}>
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.11)" }}>
                    <span className="text-3xl">📷</span>
                  </div>
                  <p className="font-medium text-sm mb-1" style={{ color: "var(--tx1)" }}>Drop photos here or click to browse</p>
                  <p className="text-xs mb-4" style={{ color: "var(--tx3)" }}>JPG, PNG, WEBP · Max 5MB each</p>
                  <button type="button" className="btn-ghost px-6 py-2 rounded-xl text-sm">Select Files</button>
                </div>

                <div className="rounded-xl p-5" style={{ background: "var(--bg2)", border: "1px solid rgba(255,255,255,0.11)" }}>
                  <p className="section-label mb-3">Photo Guidelines</p>
                  <div className="space-y-2">
                    {["✓ High quality, well-lit photos","✓ You may blur or crop your face","✗ No explicit nudity in thumbnails","✗ No photos of anyone under 18","✗ No third-party stock photos"].map(g => (
                      <p key={g} className="text-xs" style={{ color: g.startsWith("✓") ? "#22c55e" : "#ef4444", opacity: 0.8 }}>{g}</p>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold mb-1" style={{ color: "var(--tx1)" }}>Choose Your Plan</h2>
                  <p className="text-sm" style={{ color: "var(--tx2)" }}>Upgrade for better visibility and more responses.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {PLANS.map(p => (
                    <button key={p.id} type="button" onClick={() => setPlan(p.id)}
                      className="rounded-xl p-5 text-left transition-all duration-200 relative"
                      style={{
                        background: plan === p.id ? `rgba(13,16,24,0.9)` : "rgba(255,255,255,0.02)",
                        border: `2px solid ${plan === p.id ? p.accent : "rgba(255,255,255,0.08)"}`,
                        boxShadow: plan === p.id ? `0 0 24px ${p.id === "vip" ? "rgba(212,168,67,0.1)" : "rgba(255,31,78,0.1)"}` : "none",
                      }}>
                      {p.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider"
                          style={{ background: "var(--brand)", color: "white" }}>POPULAR</div>
                      )}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="font-display text-xl font-semibold" style={{ color: "var(--tx1)" }}>{p.price}</div>
                          <div className="font-mono text-[9px] tracking-wider mt-0.5" style={{ color: "var(--tx3)" }}>{p.sub}</div>
                        </div>
                        {plan === p.id && (
                          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "var(--brand)" }}>
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="font-medium text-sm mb-3" style={{ color: "var(--tx1)" }}>{p.name}</div>
                      <ul className="space-y-1.5">
                        {p.features.map(f => (
                          <li key={f} className="flex items-center gap-2 text-xs" style={{ color: "var(--tx3)" }}>
                            <span style={{ color: "#22c55e" }}>✓</span> {f}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Navigation */}
            <div className="flex gap-3 pt-2">
              {step > 1 && (
                <button type="button" onClick={() => setStep(s => s - 1)}
                  className="btn-ghost flex-1 py-4 rounded-xl text-sm">← Back</button>
              )}
              <button type="submit" disabled={loading}
                className="btn-crimson flex-1 py-4 rounded-xl text-sm tracking-wider disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <><span className="w-4 h-4 border-2 rounded-full animate-spin" style={{borderColor:"rgba(255,255,255,0.3)",borderTopColor:"white"}} /> Publishing...</>
                ) : step < 3 ? "CONTINUE →" : plan === "basic" ? "PUBLISH FREE" : `PAY & PUBLISH · ${PLANS.find(p => p.id === plan)?.price}`}
              </button>
            </div>
          </form>
        </div>
      </div>
      <MobileBar activeTab="post" />
      <Footer />
    </div>
  );
}
