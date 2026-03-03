"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex" style={{background:"var(--bg)"}}>

      {/* ── Left Panel — video background ── */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-1/2 relative overflow-hidden flex-col justify-between p-12"
        style={{borderRight:"1px solid rgba(255,255,255,0.07)"}}>

        {/* Video BG — clear and visible */}
        <div className="video-bg-container">
          <video
            autoPlay muted loop playsInline
            style={{opacity:0.60, filter:"brightness(0.92) saturate(1.2) contrast(1.05)"}}
            onError={(e) => {
              const el = e.currentTarget as HTMLVideoElement;
              // try fallback src
              if (!el.dataset.fallback) {
                el.dataset.fallback = "1";
                el.src = "https://cdn.coverr.co/videos/coverr-woman-walking-on-a-street-at-night-8148/1080p.mp4";
                el.load();
              } else {
                (el.parentElement as HTMLElement).style.background = "linear-gradient(135deg,#2a0015 0%,#0d0014 40%,#1a0020 100%)";
                el.style.display = "none";
              }
            }}
          >
            <source src="https://cdn.coverr.co/videos/coverr-beautiful-woman-5856/1080p.mp4" type="video/mp4"/>
            <source src="https://cdn.coverr.co/videos/coverr-woman-walking-on-a-street-at-night-8148/1080p.mp4" type="video/mp4"/>
          </video>
          <div className="video-bg-overlay"/>
        </div>

        {/* Extra gradient overlay for readability */}
        <div className="absolute inset-0 pointer-events-none" style={{background:"linear-gradient(180deg,rgba(9,9,14,0.6) 0%,rgba(9,9,14,0.2) 50%,rgba(9,9,14,0.7) 100%)"}}/>

        {/* Ambient glow */}
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none" style={{background:"radial-gradient(circle,rgba(255,31,78,0.15) 0%,transparent 70%)",filter:"blur(60px)"}}/>
        <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full pointer-events-none" style={{background:"radial-gradient(circle,rgba(212,168,67,0.08) 0%,transparent 70%)",filter:"blur(60px)"}}/>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:"linear-gradient(135deg,#ff1f4e,#c4002f)",boxShadow:"0 8px 22px rgba(255,31,78,0.38)"}}>
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <div>
            <div className="text-white font-bold text-xl tracking-tight">VelvetAds</div>
            <div className="font-mono text-[8px] tracking-[.18em]" style={{color:"var(--tx3)"}}>PREMIUM PLATFORM</div>
          </div>
        </div>

        {/* Copy */}
        <div className="relative z-10">
          <div className="section-label mb-4" style={{color:"var(--tx3)"}}>Exclusive Access</div>
          <h2 className="font-ui font-extrabold mb-5 leading-[1.15] text-white" style={{fontSize:"clamp(2rem,3.5vw,3rem)"}}>
            The World&apos;s Most<br/>
            <span className="text-gradient-crimson">Refined</span><br/>
            Adult Platform
          </h2>
          <p className="leading-relaxed mb-8 max-w-sm" style={{fontSize:"clamp(13px,1.6vw,15px)",color:"var(--tx2)"}}>
            Discreet, secure, and sophisticated. Connect with verified companions worldwide.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[{n:"80K+",l:"Verified Ads"},{n:"150+",l:"Countries"},{n:"256-bit",l:"Encrypted"}].map(s=>(
              <div key={s.l} className="glass-strong rounded-xl p-4">
                <div className="font-bold mb-1 text-gradient-crimson" style={{fontSize:"clamp(1.2rem,2vw,1.5rem)"}}>{s.n}</div>
                <div className="font-mono" style={{fontSize:"clamp(8px,1.2vw,9px)",color:"var(--tx3)"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="relative z-10">
          <div className="h-px w-12 mb-4" style={{background:"linear-gradient(90deg,var(--brand),transparent)"}}/>
          <p className="text-sm italic" style={{color:"var(--tx3)"}}>
            &ldquo;The only platform where luxury meets discretion.&rdquo;
          </p>
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10 relative">

        {/* Mobile logo */}
        <div className="absolute top-5 left-5 lg:hidden flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:"linear-gradient(135deg,#ff1f4e,#c4002f)"}}>
            <span className="text-white font-bold text-sm">V</span>
          </div>
          <span className="font-bold text-white text-lg">VelvetAds</span>
        </div>

        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h1 className="font-ui font-extrabold text-white mb-2" style={{fontSize:"clamp(1.6rem,4vw,2.2rem)"}}>Welcome back</h1>
            <p style={{fontSize:"clamp(13px,2vw,14px)",color:"var(--tx2)"}}>
              New here?{" "}
              <Link href="/register" className="font-semibold transition-opacity hover:opacity-80" style={{color:"var(--brand)"}}>
                Create account →
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block font-medium mb-2" style={{fontSize:"clamp(11px,1.8vw,13px)",color:"var(--tx2)"}}>Email Address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{color:"var(--tx3)"}}/>
                <input type="email" required value={form.email}
                  onChange={e=>setForm({...form,email:e.target.value})}
                  placeholder="you@example.com"
                  className="velvet-input pl-10 pr-4 py-3.5 rounded-xl"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-medium" style={{fontSize:"clamp(11px,1.8vw,13px)",color:"var(--tx2)"}}>Password</label>
                <Link href="/forgot" className="text-xs hover:opacity-70 transition-opacity" style={{color:"var(--brand)"}}>Forgot?</Link>
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{color:"var(--tx3)"}}/>
                <input type={showPass?"text":"password"} required value={form.password}
                  onChange={e=>setForm({...form,password:e.target.value})}
                  placeholder="••••••••"
                  className="velvet-input pl-10 pr-12 py-3.5 rounded-xl"
                />
                <button type="button" onClick={()=>setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                  style={{color:"var(--tx3)"}}>
                  {showPass?<EyeOff size={16}/>:<Eye size={16}/>}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label className="flex items-center gap-3 cursor-pointer select-none py-1">
              <div className={`v-checkbox ${form.remember?"on":""}`} onClick={()=>setForm({...form,remember:!form.remember})}>
                {form.remember&&<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>}
              </div>
              <span style={{fontSize:"clamp(12px,2vw,14px)",color:"var(--tx2)"}}>Keep me signed in</span>
            </label>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="btn-brand w-full py-4 rounded-xl font-bold tracking-widest disabled:opacity-50 flex items-center justify-center gap-2 text-sm">
              {loading?(
                <><span className="w-4 h-4 border-2 rounded-full animate-spin" style={{borderColor:"rgba(255,255,255,0.3)",borderTopColor:"white"}}/> SIGNING IN...</>
              ):"SIGN IN"}
            </button>

            {/* OR */}
            <div className="divider-ornament">
              <span className="font-mono text-[9px] tracking-widest" style={{color:"var(--tx3)"}}>OR</span>
            </div>

            {/* Social */}
            <div className="grid grid-cols-2 gap-3">
              {[{icon:"G",label:"Google"},{icon:"𝕏",label:"Twitter"}].map(p=>(
                <button key={p.label} type="button"
                  className="btn-ghost flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white">
                  <span className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold" style={{background:"rgba(255,255,255,0.06)"}}>{p.icon}</span>
                  {p.label}
                </button>
              ))}
            </div>
          </form>

          <p className="text-center font-mono mt-7" style={{fontSize:"clamp(9px,1.5vw,10px)",color:"var(--tx4)"}}>
            🔒 END-TO-END ENCRYPTED · 18+ ONLY · GDPR COMPLIANT
          </p>
        </div>
      </div>
    </div>
  );
}
