"use client";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AgeVerifyPage() {
  const router = useRouter();
  const [declined, setDeclined] = useState(false);
  const [entering, setEntering] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // if (typeof window !== "undefined" && localStorage.getItem("va_age") === "true") router.replace("/post-list");
  }, [router]);

  const enter = () => {
    setEntering(true);
    if (typeof window !== "undefined") localStorage.setItem("va_age","true");
    setTimeout(() => router.push("/post-list"), 480);
  };
  const leave = () => { setDeclined(true); setTimeout(() => { window.location.href = "https://www.google.com"; }, 1400); };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{background:"radial-gradient(ellipse at 50% 28%,rgba(255,31,78,0.14) 0%,transparent 55%),radial-gradient(ellipse at 80% 80%,rgba(201,168,76,0.07) 0%,transparent 50%),var(--bg)"}}>
      <div className="absolute inset-0 opacity-[0.022] pointer-events-none"
        style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.7) 1px,transparent 1px)",backgroundSize:"80px 80px"}} />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{background:"linear-gradient(135deg,#ff1f4e,#c4002f)",boxShadow:"0 4px 16px rgba(255,31,78,0.42)"}}>
          <span className="text-white font-display font-bold text-sm">V</span>
        </div>
        <span className="font-ui font-bold text-xl font-semibold tracking-wide" style={{color:"var(--tx1)"}}>VelvetAds</span>
        <span className="font-mono text-[8px] px-2 py-0.5 rounded glass-gold" style={{color:"var(--gold)"}}>PREMIUM</span>
      </div>

      {declined ? (
        <p className="font-display text-2xl anim-fade" style={{color:"var(--tx2)"}}>Redirecting you away...</p>
      ) : (
        <div className={`w-full max-w-[420px] transition-all duration-500 ${entering?"opacity-0 scale-95":"opacity-100 scale-100"}`}>
          <div className="glass-strong rounded-2xl overflow-hidden" style={{boxShadow:"0 40px 100px rgba(0,0,0,0.75),inset 0 1px 0 rgba(255,255,255,0.08)"}}>
            <div className="h-0.5" style={{background:"linear-gradient(90deg,transparent,var(--brand) 35%,var(--gold) 70%,transparent)"}} />
            <div className="p-8 sm:p-10">
              <div className="flex justify-center mb-8">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full animate-pulse opacity-25"
                    style={{background:"radial-gradient(circle,rgba(255,31,78,0.6),transparent 70%)"}} />
                  <div className="w-20 h-20 rounded-full glass-crimson flex items-center justify-center">
                    <span className="font-display text-3xl font-bold text-gradient-crimson">18+</span>
                  </div>
                </div>
              </div>
              <h1 className="font-ui font-bold text-3xl sm:text-4xl font-semibold text-center mb-1 tracking-wide" style={{color:"var(--tx1)",lineHeight:1.2}}>Age Verification</h1>
              <p className="font-display text-lg italic text-center mb-6 text-gradient-crimson">Required to Enter</p>
              <p className="text-center font-ui text-sm leading-relaxed mb-7" style={{color:"var(--tx2)"}}>
                VelvetAds contains adult content for individuals aged <span style={{color:"var(--brand)"}}>18+</span> only.
              </p>
              <div className="glass-gold rounded-xl p-4 mb-7">
                <div className="flex gap-3">
                  <AlertTriangle size={15} style={{color:"var(--gold)",flexShrink:0,marginTop:2}} />
                  <p className="font-ui text-xs leading-relaxed" style={{color:"var(--tx3)"}}>
                    <span className="font-medium" style={{color:"var(--gold)"}}>Adult Content Warning — </span>
                    This platform features explicit adult service advertisements. All participants confirm they are adults.
                  </p>
                </div>
              </div>
              <p className="text-center font-ui text-xs mb-6" style={{color:"var(--tx3)"}}>
                By entering you agree to our{" "}
                <Link href="/terms" className="underline" style={{color:"var(--brand)"}}>Terms</Link>
                {" & "}
                <Link href="/privacy" className="underline" style={{color:"var(--brand)"}}>Privacy Policy</Link>
              </p>
              <div className="space-y-3">
                <button onClick={enter} className="btn-crimson w-full py-4 rounded-xl font-ui text-sm font-semibold tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck size={16} /> I AM 18+ — ENTER
                </button>
                <button onClick={leave} className="btn-ghost w-full py-3.5 rounded-xl font-ui text-xs">I am under 18 — Leave</button>
              </div>
            </div>
            <div className="pb-5 text-center">
              <p className="font-mono text-[9px] tracking-widest" style={{color:"var(--tx3)"}}>© 2025 VELVETADS · ALL RIGHTS RESERVED</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
