"use client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import Link from "next/link";
import { MOCK_ADS } from "@/lib/ads-data";

const STATS = [
  { label: "Active Listings", value: "3", delta: "+1", icon: "◈" },
  { label: "Total Views", value: "2,891", delta: "+12%", icon: "◎" },
  { label: "New Inquiries", value: "47", delta: "+8 today", icon: "◉" },
  { label: "Saved by Users", value: "124", delta: "+14", icon: "♡" },
];

export default function DashboardPage() {
  const myAds = MOCK_ADS.slice(0, 3).map((ad, i) => ({
    ...ad,
    status: i < 2 ? "active" : "expired",
    plan: i === 0 ? "vip" : i === 1 ? "featured" : "basic",
    expires: i === 0 ? "Mar 15, 2026" : i === 1 ? "Feb 28, 2026" : "Jan 30, 2026",
  }));

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 gap-4">
          <div>
            <span className="section-label">My Account</span>
            <h1 className="font-display text-3xl font-semibold mt-1" style={{ color: "var(--tx1)" }}>Dashboard</h1>
            <p className="text-sm mt-1" style={{ color: "var(--tx2)" }}>
              Welcome back, <span style={{ color: "var(--brand)" }}>Sophia</span>
            </p>
          </div>
          <Link href="/post-ad" className="btn-crimson px-5 py-2.5 rounded-xl text-sm tracking-wider hidden sm:flex items-center gap-2">
            + NEW AD
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((s, i) => (
            <div key={s.label} className="rounded-xl p-5 anim-up" className="glass-strong anim-up" style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-xl" style={{ color: "var(--tx3)" }}>{s.icon}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22c55e" }}>{s.delta}</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-semibold mb-1" style={{ color: "var(--tx1)" }}>{s.value}</div>
              <div className="text-xs" style={{ color: "var(--tx3)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Ads */}
          <div className="lg:col-span-2">
            <div className="rounded-xl overflow-hidden" className="glass-strong">
              <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span className="font-display text-lg font-semibold" style={{ color: "var(--tx1)" }}>My Listings</span>
                <Link href="/post-ad" className="text-xs font-mono tracking-wide transition-colors" style={{ color: "var(--brand)" }}>+ ADD NEW</Link>
              </div>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                {myAds.map(ad => (
                  <div key={ad.id} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ad.status === "active" ? "#22c55e" : "var(--tx3)" }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <p className="text-sm font-medium truncate" style={{ color: "var(--tx1)" }}>{ad.title}</p>
                        {ad.plan === "vip" && <span className="badge-vip shrink-0">★ VIP</span>}
                        {ad.plan === "featured" && <span className="badge-verified shrink-0">FEATURED</span>}
                      </div>
                      <p className="text-xs" style={{ color: "var(--tx3)" }}>
                        {ad.views.toLocaleString()} views · Expires {ad.expires}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Link href={`/ad/${ad.id}`} className="btn-ghost w-7 h-7 rounded-lg flex items-center justify-center text-xs">👁</Link>
                      <button className="btn-ghost w-7 h-7 rounded-lg flex items-center justify-center text-xs">✏</button>
                      <button className="btn-ghost w-7 h-7 rounded-lg flex items-center justify-center text-xs" style={{ color: "#ef4444" }}>🗑</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="rounded-xl overflow-hidden mt-4" className="glass-strong">
              <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span className="font-display text-lg font-semibold" style={{ color: "var(--tx1)" }}>Recent Activity</span>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { icon: "💬", text: "New message from anonymous user", time: "2 min ago", color: "var(--brand)" },
                  { icon: "👁", text: "Your ad was viewed 12 times today", time: "1 hr ago", color: "#22c55e" },
                  { icon: "🔖", text: "3 users saved your listing", time: "3 hr ago", color: "var(--gold)" },
                  { icon: "⭐", text: "VIP status expires in 14 days", time: "1 day ago", color: "#f97316" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs" style={{ color: "var(--tx2)" }}>{item.text}</p>
                    </div>
                    <span className="font-mono text-[9px] shrink-0" style={{ color: "var(--tx3)" }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Profile card */}
            <div className="rounded-xl p-6 text-center" className="glass-strong">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
                style={{ background: "linear-gradient(135deg, #ff1f4e, #c4002f)", boxShadow: "0 8px 24px rgba(255,31,78,0.3)" }}>
                <span className="font-display text-2xl font-bold text-white">S</span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-0.5" style={{ color: "var(--tx1)" }}>Sophia</h3>
              <p className="text-xs mb-3" style={{ color: "var(--tx3)" }}>@sophia_velvet · New York</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="badge-verified">✓ VERIFIED</span>
                <span className="badge-vip">★ VIP</span>
              </div>
              <Link href="/profile" className="btn-ghost w-full py-2.5 rounded-xl text-xs text-center block">Edit Profile</Link>
            </div>

            {/* Upgrade CTA */}
            <div className="rounded-xl p-5 relative overflow-hidden"
              style={{ background: "rgba(13,16,24,0.95)", border: "1px solid rgba(212,168,67,0.2)" }}>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl pointer-events-none"
                style={{ background: "rgba(212,168,67,0.1)" }} />
              <div className="relative">
                <span className="section-label text-gradient-gold">Upgrade</span>
                <h3 className="font-display text-xl font-semibold mt-1 mb-2" style={{ color: "var(--tx1)" }}>
                  Go VIP Elite
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--tx3)" }}>
                  VIP ads receive 5× more views. Top placement on every listing page + gold badge.
                </p>
                <button className="btn-gold w-full py-3 rounded-xl text-xs font-bold tracking-wider">UPGRADE · $29.99</button>
              </div>
            </div>

            {/* Quick links */}
            <div className="rounded-xl overflow-hidden" className="glass-strong">
              {[
                { label: "Messages", icon: "💬", href: "/messages" },
                { label: "Saved Listings", icon: "🔖", href: "/saved" },
                { label: "Billing", icon: "💳", href: "/billing" },
                { label: "Settings", icon: "⚙", href: "/settings" },
                { label: "Help & Support", icon: "?", href: "/support" },
              ].map(item => (
                <Link key={item.label} href={item.href}
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/2"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="text-base w-5 text-center">{item.icon}</span>
                  <span className="text-sm flex-1" style={{ color: "var(--tx2)" }}>{item.label}</span>
                  <span style={{ color: "var(--tx3)" }}>›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <MobileBar activeTab="signin" />
      <Footer />
    </div>
  );
}
