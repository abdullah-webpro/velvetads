"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ACCOUNT_TYPES = [
  { id: "advertiser", icon: "◈", title: "Advertiser", desc: "Post personal escort & companion ads" },
  { id: "agency", icon: "◉", title: "Agency", desc: "Manage multiple profiles & listings" },
  { id: "client", icon: "◎", title: "Client", desc: "Browse and contact advertisers" },
];

const STEPS = ["Account Type", "Your Details", "Security"];

interface FormState {
  type: string;
  email: string;
  username: string;
  dob: string;
  phone: string;
  city: string;
  country: string;
  password: string;
  confirm: string;
  agreeAge: boolean;
  agreeTerms: boolean;
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormState>({
    type: "advertiser", email: "", username: "", dob: "",
    phone: "", city: "", country: "", password: "", confirm: "",
    agreeAge: false, agreeTerms: false,
  });

  const set = (k: keyof FormState, v: string | boolean) => setForm(f => ({...f, [k]: v}));

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(s => s + 1); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    router.push("/dashboard");
  };

  const passwordStrength = (p: string) => {
    let s = 0;
    if (p.length > 6) s++;
    if (p.length > 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9!@#$%]/.test(p)) s++;
    return s;
  };
  const pwStr = passwordStrength(form.password);
  const pwColors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"];
  const pwLabels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background:"var(--bg)" }}>
      {/* Video background */}
      <div className="video-bg-container">
        <video autoPlay muted loop playsInline
          style={{opacity:0.55, filter:"brightness(0.92) saturate(1.15) contrast(1.05)"}}
          onError={(e) => {
            const el = e.currentTarget as HTMLVideoElement;
            if (!el.dataset.fallback) {
              el.dataset.fallback = "1";
              el.src = "https://cdn.coverr.co/videos/coverr-beautiful-woman-5856/1080p.mp4";
              el.load();
            } else {
              (el.parentElement as HTMLElement).style.background = "linear-gradient(135deg,#1a0010,#0d0014)";
              el.style.display = "none";
            }
          }}
        >
          <source src="https://cdn.coverr.co/videos/coverr-fashion-model-walking-in-the-city-4518/1080p.mp4" type="video/mp4"/>
          <source src="https://cdn.coverr.co/videos/coverr-beautiful-woman-5856/1080p.mp4" type="video/mp4"/>
        </video>
        <div className="video-bg-overlay" />
      </div>

      <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #c4002f 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="w-full max-w-[480px] relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #ff1f4e, #c4002f)", boxShadow: "0 8px 24px rgba(255,31,78,0.35)" }}>
              <span className="text-white font-display font-bold text-lg">V</span>
            </div>
            <span className="font-ui font-bold text-xl" style={{ color: "var(--tx1)" }}>VelvetAds</span>
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-semibold mb-2" style={{ color: "var(--tx1)" }}>Create Account</h1>
          <p className="text-sm" style={{ color: "var(--tx2)" }}>
            Already a member?{" "}
            <Link href="/login" className="font-medium" style={{ color: "var(--brand)" }}>Sign in →</Link>
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center mb-8 relative">
          <div className="absolute top-4 left-4 right-4 h-px" style={{ background: "rgba(255,255,255,0.11)" }} />
          <div className="absolute top-4 left-4 h-px transition-all duration-500"
            style={{ background: "linear-gradient(90deg, var(--brand), var(--gold))", width: `${((step - 1) / 2) * 100}%`, right: "auto", maxWidth: "calc(100% - 2rem)" }} />
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col items-center relative z-10">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300"
                style={{
                  background: i + 1 <= step ? "linear-gradient(135deg, #ff1f4e, #c4002f)" : "var(--bg2)",
                  border: i + 1 <= step ? "none" : "1px solid rgba(255,255,255,0.16)",
                  color: i + 1 <= step ? "white" : "var(--tx3)",
                  boxShadow: i + 1 === step ? "0 0 16px rgba(255,31,78,0.5)" : "none",
                }}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span className="text-[10px] mt-1.5 font-mono tracking-wide hidden sm:block"
                style={{ color: i + 1 === step ? "var(--brand)" : "var(--tx3)" }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="rounded-2xl overflow-hidden"
          style={{ background: "rgba(13,16,24,0.9)", border: "1px solid rgba(255,255,255,0.11)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.6)" }}>

          <div className="h-0.5" style={{ background: "linear-gradient(90deg, transparent, var(--brand), transparent)" }} />

          <form onSubmit={handleNext} className="p-6 sm:p-8 space-y-5">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold mb-1" style={{ color: "var(--tx1)" }}>Account Type</h2>
                  <p className="text-sm mb-5" style={{ color: "var(--tx2)" }}>How will you use VelvetAds?</p>
                </div>
                <div className="space-y-3">
                  {ACCOUNT_TYPES.map(t => (
                    <button key={t.id} type="button" onClick={() => set("type", t.id)}
                      className="w-full rounded-xl p-4 text-left transition-all duration-200 flex items-center gap-4"
                      style={{
                        background: form.type === t.id ? "rgba(255,31,78,0.08)" : "rgba(255,255,255,0.02)",
                        border: form.type === t.id ? "1px solid rgba(255,31,78,0.35)" : "1px solid rgba(255,255,255,0.08)",
                        boxShadow: form.type === t.id ? "0 0 20px rgba(255,31,78,0.08)" : "none",
                      }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
                        style={{ background: form.type === t.id ? "rgba(255,31,78,0.15)" : "rgba(255,255,255,0.04)", color: form.type === t.id ? "var(--brand)" : "var(--tx3)" }}>
                        {t.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm mb-0.5" style={{ color: form.type === t.id ? "var(--tx1)" : "var(--tx2)" }}>{t.title}</div>
                        <div className="text-xs" style={{ color: "var(--tx3)" }}>{t.desc}</div>
                      </div>
                      {form.type === t.id && (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: "var(--brand)" }}>
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl p-3.5" style={{ background: "rgba(255,31,78,0.06)", border: "1px solid rgba(255,31,78,0.15)" }}>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--tx3)" }}>
                    🔞 You must be at least <span style={{ color: "var(--brand)" }}>18 years old</span> to create an account.
                    Age verification may be required before posting.
                  </p>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h2 className="font-display text-xl font-semibold" style={{ color: "var(--tx1)" }}>Personal Details</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Email *</label>
                    <input type="email" required value={form.email}
                      onChange={e => set("email", e.target.value)}
                      placeholder="your@email.com"
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Username *</label>
                    <input type="text" required value={form.username}
                      onChange={e => set("username", e.target.value)}
                      placeholder="@handle"
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Date of Birth *</label>
                    <input type="date" required value={form.dob}
                      onChange={e => set("dob", e.target.value)}
                      max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                    <p className="text-[10px] mt-1" style={{ color: "var(--tx3)" }}>Must be 18+</p>
                  </div>
                  <div>
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Phone</label>
                    <input type="tel" value={form.phone}
                      onChange={e => set("phone", e.target.value)}
                      placeholder="+1 555 000 0000"
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>City</label>
                    <input type="text" value={form.city}
                      onChange={e => set("city", e.target.value)}
                      placeholder="Your city"
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Country</label>
                    <input type="text" value={form.country}
                      onChange={e => set("country", e.target.value)}
                      placeholder="Your country"
                      className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  </div>
                </div>
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <h2 className="font-display text-xl font-semibold" style={{ color: "var(--tx1)" }}>Secure Your Account</h2>
                <div>
                  <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Password *</label>
                  <input type="password" required value={form.password}
                    onChange={e => set("password", e.target.value)}
                    placeholder="Min. 8 characters"
                    className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  {form.password && (
                    <div className="mt-2">
                      <div className="flex gap-1">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
                            style={{ background: i <= pwStr ? pwColors[pwStr] : "rgba(255,255,255,0.11)" }} />
                        ))}
                      </div>
                      <p className="text-[10px] mt-1" style={{ color: pwColors[pwStr] }}>{pwLabels[pwStr]}</p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs tracking-wide mb-1.5" style={{ color: "var(--tx2)" }}>Confirm Password *</label>
                  <input type="password" required value={form.confirm}
                    onChange={e => set("confirm", e.target.value)}
                    placeholder="Repeat password"
                    className="velvet-input w-full px-4 py-3 rounded-xl text-sm" />
                  {form.confirm && form.confirm !== form.password && (
                    <p className="text-xs mt-1" style={{ color: "#ef4444" }}>Passwords do not match</p>
                  )}
                </div>
                <div className="space-y-3 pt-1">
                  {([
                    { k: "agreeAge" as keyof FormState, text: "I confirm I am at least 18 years of age *" },
                    { k: "agreeTerms" as keyof FormState, text: (<>I agree to the <Link href="/terms" className="underline" style={{color:"var(--brand)"}}>Terms of Service</Link> and <Link href="/privacy" className="underline" style={{color:"var(--brand)"}}>Privacy Policy</Link> *</>) },
                  ]).map(item => (
                    <label key={item.k} className="flex items-start gap-3 cursor-pointer select-none">
                      <div
                        className={`velvet-checkbox mt-0.5 ${form[item.k] ? "checked" : ""}`}
                        onClick={() => set(item.k, !form[item.k])}
                      >
                        {form[item.k] && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        )}
                      </div>
                      <span className="text-xs leading-relaxed" style={{ color: "var(--tx2)" }}>{item.text}</span>
                    </label>
                  ))}
                </div>
              </>
            )}

            {/* Nav */}
            <div className="flex gap-3 pt-2">
              {step > 1 && (
                <button type="button" onClick={() => setStep(s => s - 1)}
                  className="btn-ghost flex-1 py-3.5 rounded-xl text-sm">← Back</button>
              )}
              <button type="submit" disabled={loading}
                className="btn-crimson flex-1 py-3.5 rounded-xl text-sm tracking-wider disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <><span className="w-4 h-4 border-2 rounded-full animate-spin" style={{borderColor:"rgba(255,255,255,0.3)",borderTopColor:"white"}}/> Creating...</>
                ) : step < 3 ? "CONTINUE →" : "CREATE ACCOUNT"}
              </button>
            </div>
          </form>
        </div>

        <p className="text-center font-mono text-[9px] tracking-wider mt-5" style={{ color: "var(--tx3)" }}>
          🔒 ENCRYPTED · GDPR COMPLIANT · ADULTS ONLY
        </p>
      </div>
    </div>
  );
}