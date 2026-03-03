"use client";
import { Home, MessageCircle, Phone, Plus, SlidersHorizontal, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type TabId = "home" | "filters" | "post" | "signin" | "call" | "message" | "whatsapp";

interface Tab {
  id: TabId;
  label: string;
  href?: string;
  icon: React.ReactNode;
  color?: string;
}

interface MobileBarProps {
  activeTab: TabId;
  onFiltersClick?: () => void;
  onMessageClick?: () => void;
  phoneNumber?: string;
  adMode?: boolean;
}

const WA_ICON = (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function MobileBar({ activeTab, onFiltersClick, onMessageClick, phoneNumber, adMode }: MobileBarProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLElement | null>>({});
  const [ind, setInd] = useState({ left: 0, width: 0, ready: false });

  const browseTabs: Tab[] = [
    { id: "home",    label: "Home",    href: "/post-list",  icon: <Home size={22}/> },
    { id: "filters", label: "Filters",                   icon: <SlidersHorizontal size={22}/> },
    { id: "post",    label: "Post Ad", href: "/post-ad", icon: <Plus size={22}/> },
    { id: "signin",  label: "Sign In", href: "/login",   icon: <User size={22}/> },
  ];

  const adTabs: Tab[] = [
    { id: "home",     label: "Home",     href: "/post-list", icon: <Home size={22}/> },
    { id: "call",     label: "Call",     href: phoneNumber ? "tel:"+phoneNumber : undefined, icon: <Phone size={22}/>, color: "#ff6b8a" },
    { id: "message",  label: "Message",  icon: <MessageCircle size={22}/> },
    { id: "whatsapp", label: "WhatsApp", href: phoneNumber ? "https://wa.me/"+(phoneNumber||"").replace(/\D/g,"") : undefined, icon: WA_ICON, color: "#25d366" },
  ];

  const tabs = adMode ? adTabs : browseTabs;

  const recalc = (id: string) => {
    const btn = btnRefs.current[id];
    const pill = pillRef.current;
    if (!btn || !pill) return;
    const pR = pill.getBoundingClientRect();
    const bR = btn.getBoundingClientRect();
    setInd({ left: bR.left - pR.left, width: bR.width, ready: true });
  };

  useEffect(() => {
    const t = setTimeout(() => recalc(activeTab), 60);
    return () => clearTimeout(t);
  }, [activeTab]);

  useEffect(() => {
    const h = () => recalc(activeTab);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, [activeTab]);

  return (
    <nav className="mobile-bar" aria-label="Mobile navigation">
      <div ref={pillRef} className="mobile-bar-pill-v6">
        {/* Sliding pill indicator */}
        <span
          aria-hidden
          className="mbar-indicator"
          style={{
            left: ind.left + 4,
            width: Math.max(0, ind.width - 8),
            transition: ind.ready ? "left 0.34s cubic-bezier(0.34,1.4,0.64,1), width 0.34s cubic-bezier(0.34,1.4,0.64,1)" : "none",
          }}
        />

        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          const clr = isActive ? (tab.color || "#ffffff") : (tab.color ? tab.color+"77" : "rgba(255,255,255,0.42)");

          const content = (
            <>
              <span className={"mbar-icon" + (isActive ? " mbar-icon-active" : "")}>{tab.icon}</span>
              <span className={"mbar-lbl" + (isActive ? " mbar-lbl-active" : "")}>{tab.label}</span>
            </>
          );

          const cls = "mbar-btn";
          const sty: React.CSSProperties = { color: clr };

          if (tab.href) {
            const ext = tab.href.startsWith("http") || tab.href.startsWith("tel:");
            if (ext) {
              return (
                <a key={tab.id} href={tab.href}
                  target={tab.href.startsWith("http") ? "_blank" : undefined}
                  rel={tab.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cls} style={sty}
                  ref={el => { btnRefs.current[tab.id] = el; }}
                  onClick={() => { recalc(tab.id); if (tab.id==="message") onMessageClick?.(); }}
                >{content}</a>
              );
            }
            return (
              <Link key={tab.id} href={tab.href}
                className={cls} style={sty}
                ref={el => { btnRefs.current[tab.id] = el; }}
                onClick={() => recalc(tab.id)}
              >{content}</Link>
            );
          }
          return (
            <button key={tab.id} type="button" className={cls} style={sty}
              ref={el => { btnRefs.current[tab.id] = el; }}
              onClick={() => { recalc(tab.id); if(tab.id==="filters") onFiltersClick?.(); if(tab.id==="message") onMessageClick?.(); }}
            >{content}</button>
          );
        })}
      </div>
    </nav>
  );
}
