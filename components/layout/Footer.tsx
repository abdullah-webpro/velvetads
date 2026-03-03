import Link from "next/link";
import { ShieldCheck, Lock, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 sm:mt-20 relative" style={{borderTop:"1px solid rgba(255,255,255,0.08)"}}>
      <div className="absolute inset-x-0 top-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(255,31,78,0.4),rgba(201,168,76,0.3),transparent)"}} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:"linear-gradient(135deg,#ff1f4e,#c4002f)",boxShadow:"0 4px 12px rgba(255,31,78,0.32)"}}>
                <span className="text-white font-display font-bold">V</span>
              </div>
              <div>
                <div className="font-ui font-bold text-xl font-semibold tracking-wide" style={{color:"var(--tx1)"}}>VelvetAds</div>
                <div className="font-mono text-[7px] tracking-[0.18em]" style={{color:"var(--gold)"}}>PREMIUM PLATFORM</div>
              </div>
            </div>
            <p className="font-ui text-xs leading-relaxed mb-4 max-w-xs" style={{color:"var(--tx3)"}}>
              The world's most refined adult classified advertising platform. Discreet, verified, and secure.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 font-mono text-[9px] px-2.5 py-1 rounded glass-crimson" style={{color:"var(--tx-crimson)"}}><Star size={9}/> 18+ ONLY</span>
              <span className="flex items-center gap-1 font-mono text-[9px] px-2.5 py-1 rounded" style={{background:"rgba(34,197,94,0.08)",border:"1px solid rgba(34,197,94,0.2)",color:"#22c55e"}}><ShieldCheck size={9}/> VERIFIED</span>
              <span className="flex items-center gap-1 font-mono text-[9px] px-2.5 py-1 rounded glass-gold" style={{color:"var(--gold)"}}><Lock size={9}/> ENCRYPTED</span>
            </div>
          </div>
          <div>
            <p className="section-label mb-4">Browse</p>
            <ul className="space-y-2.5">
              {["Women","Men","Trans","Couples","Massage","BDSM","Webcam"].map(c => (
                <li key={c}><Link href={`/post-list?cat=${c}`} className="font-ui text-xs hover:opacity-100 transition-opacity" style={{color:"rgba(255,255,255,0.75)"}}>{c}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-label mb-4">Account</p>
            <ul className="space-y-2.5">
              {[{l:"Sign Up",h:"/register"},{l:"Sign In",h:"/login"},{l:"Post Ad",h:"/post-ad"},{l:"Dashboard",h:"/dashboard"},{l:"Pricing",h:"/pricing"}].map(i => (
                <li key={i.l}><Link href={i.h} className="font-ui text-xs hover:opacity-100 transition-opacity" style={{color:"rgba(255,255,255,0.75)"}}>{i.l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-label mb-4">Legal</p>
            <ul className="space-y-2.5">
              {[{l:"Terms",h:"/terms"},{l:"Privacy Policy",h:"/privacy"},{l:"DMCA",h:"/dmca"},{l:"2257 Statement",h:"/2257"},{l:"Anti-Trafficking",h:"/safety"},{l:"Contact",h:"/contact"}].map(i => (
                <li key={i.l}><Link href={i.h} className="font-ui text-xs hover:opacity-100 transition-opacity" style={{color:"rgba(255,255,255,0.75)"}}>{i.l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3" style={{borderTop:"1px solid rgba(255,255,255,0.08)"}}>
          <p className="font-mono text-[9px] tracking-widest" style={{color:"var(--tx3)"}}>© 2025 VELVETADS · ALL RIGHTS RESERVED · ADULTS ONLY</p>
          <p className="font-mono text-[9px] text-center" style={{color:"var(--tx3)",opacity:0.6}}>
            All advertisers are 18+ ·{" "}<Link href="/report" className="underline" style={{color:"var(--tx-crimson)"}}>Report Content</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
