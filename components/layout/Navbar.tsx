"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Plus, LogIn, UserPlus, Menu, X, ChevronRight, Search, ChevronDown } from "lucide-react";
import { WORLD_DATA } from "@/lib/world-data";

const CATS = ["Women","Men","Trans","Couples","Massage","Fetish","BDSM","Webcam"];
const THREE_COUNTRIES = ["United States","United Kingdom","Canada"];

interface LocResult { flag:string; country:string; state:string; city:string }

function searchAll(q:string):LocResult[] {
  if(!q||q.length<1) return [];
  const query = q.toLowerCase().trim();
  const results:LocResult[] = [];
  for(const country of WORLD_DATA) {
    for(const [state,cities] of Object.entries(country.states)) {
      for(const city of cities) {
        if(city.toLowerCase().includes(query)||state.toLowerCase().includes(query)||country.name.toLowerCase().includes(query)) {
          results.push({flag:country.flag,country:country.name,state,city});
          if(results.length>=16) return results;
        }
      }
    }
  }
  return results;
}

function groupResults(results:LocResult[]) {
  const map = new Map<string,LocResult[]>();
  for(const r of results) {
    if(!map.has(r.country)) map.set(r.country,[]);
    map.get(r.country)!.push(r);
  }
  return map;
}

function HierarchicalSearch({onSelect,onClose}:{onSelect:(city:string,state:string,country:string)=>void,onClose:()=>void}) {
  const [selCountry,setSelCountry] = useState<string|null>(null);
  const [openStates,setOpenStates] = useState<Set<string>>(new Set());
  const countryData = WORLD_DATA.filter(c=>THREE_COUNTRIES.includes(c.name));

  const toggleState=(s:string)=>{
    setOpenStates(prev=>{const n=new Set(prev);n.has(s)?n.delete(s):n.add(s);return n;});
  };

  return (
    <div className="loc-dropdown anim-down" style={{minWidth:300}}>
      <div className="loc-group">🌍 Browse by Location</div>
      {countryData.map(country=>(
        <div key={country.name}>
          <button
            className="w-full flex items-center gap-3 px-4 py-3 transition-colors text-left"
            style={{borderBottom:"1px solid rgba(255,255,255,0.05)",background:selCountry===country.name?"rgba(255,31,78,0.08)":undefined}}
            onClick={()=>setSelCountry(c=>c===country.name?null:country.name)}>
            <span className="text-xl">{country.flag}</span>
            <span className="flex-1 font-ui text-[14px] font-semibold text-white">{country.name}</span>
            <ChevronDown size={14} style={{color:"var(--w40)",transform:selCountry===country.name?"rotate(180deg)":"none",transition:"transform .2s"}}/>
          </button>
          {selCountry===country.name && (
            <div style={{background:"rgba(0,0,0,0.25)"}}>
              {Object.entries(country.states).map(([state,cities])=>(
                <div key={state}>
                  <button
                    className="w-full flex items-center justify-between px-6 py-2.5 text-left transition-colors"
                    style={{borderBottom:"1px solid rgba(255,255,255,0.04)",color:openStates.has(state)?"#fff":"var(--w70)",background:openStates.has(state)?"rgba(255,255,255,0.04)":undefined}}
                    onClick={()=>toggleState(state)}>
                    <span className="font-ui text-[13px] font-medium">{state}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px]" style={{color:"var(--w40)"}}>{cities.length}</span>
                      <ChevronRight size={12} style={{color:"var(--w40)",transform:openStates.has(state)?"rotate(90deg)":"none",transition:"transform .2s"}}/>
                    </div>
                  </button>
                  {openStates.has(state) && (
                    <div style={{background:"rgba(0,0,0,0.15)"}}>
                      {cities.map(city=>(
                        <button key={city}
                          className="w-full flex items-center gap-2 text-left transition-colors"
                          style={{padding:"8px 16px 8px 52px",borderBottom:"1px solid rgba(255,255,255,0.03)",color:"var(--w70)",fontFamily:"Inter,sans-serif",fontSize:13}}
                          onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="rgba(255,31,78,0.07)";(e.currentTarget as HTMLElement).style.color="#fff";}}
                          onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="";(e.currentTarget as HTMLElement).style.color="var(--w70)";}}
                          onClick={()=>{onSelect(city,state,country.name);onClose();}}>
                          <span className="w-1 h-1 rounded-full bg-current opacity-50 flex-shrink-0"/>
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [mobileOpen,setMobileOpen] = useState(false);
  const [query,setQuery] = useState("");
  const [results,setResults] = useState<LocResult[]>([]);
  const [showDrop,setShowDrop] = useState(false);
  const [showHier,setShowHier] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const onQueryChange = useCallback((q:string)=>{
    setQuery(q);
    if(q.length>=1){setResults(searchAll(q));setShowDrop(true);setShowHier(false);}
    else{setResults([]);setShowDrop(false);}
  },[]);

  useEffect(()=>{
    const h=(e:MouseEvent)=>{if(wrapRef.current&&!wrapRef.current.contains(e.target as Node)){setShowDrop(false);setShowHier(false);}};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);

  const handleSelect=(city:string,state:string,country:string)=>{
    const label=country==="United States"?`${city}, ${state}`:`${city}, ${country}`;
    setQuery(label);setShowDrop(false);setShowHier(false);setMobileOpen(false);
    router.push(`/post-list?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`);
  };

  const grouped = groupResults(results);

  return (
    <header className="sticky top-0 z-50 glass-dark">
      <div className="line-top" />
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center gap-3 h-16">

          {/* Logo */}
          <Link href="/post-list" className="flex items-center gap-2 shrink-0 group mr-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
              style={{background:"linear-gradient(135deg,#ff1f4e,#c4002f)",boxShadow:"0 4px 14px rgba(255,31,78,0.38)"}}>
              <span className="text-white font-display font-bold text-[15px]">V</span>
            </div>
            <div className="leading-none">
              <div className="font-display text-[18px] sm:text-[20px] font-bold text-white" style={{letterSpacing:".01em"}}>VelvetAds</div>
              <div className="font-mono text-[7px] tracking-[.18em] mt-0.5 hidden sm:block" style={{color:"var(--w40)"}}>PREMIUM PLATFORM</div>
            </div>
          </Link>

          {/* Desktop search */}
          <div ref={wrapRef} className="hidden md:flex flex-1 max-w-[360px] relative items-center gap-1.5">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{color:"var(--w40)"}}/>
              <input type="text" value={query}
                onChange={e=>onQueryChange(e.target.value)}
                onFocus={()=>{if(!query){setShowHier(true);setShowDrop(false);}else setShowDrop(true);}}
                placeholder="Search city, state..."
                className="velvet-input pl-8 pr-7 py-2.5 rounded-xl text-[13px]"
              />
              {query
                ?<button className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100" onClick={()=>{setQuery("");setShowDrop(false);}}>
                  <X size={11} style={{color:"var(--w70)"}}/>
                </button>
                :<MapPin size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-25 pointer-events-none" style={{color:"var(--w70)"}}/>
              }
            </div>
            <button className="btn-ghost px-2.5 py-2.5 rounded-xl text-[12px] flex items-center gap-1 flex-shrink-0"
              onClick={()=>{setShowHier(h=>!h);setShowDrop(false);setQuery("");}}>
              <span>🌍</span><ChevronDown size={10} style={{color:"var(--w40)"}}/>
            </button>
            {showDrop && results.length>0 && (
              <div className="loc-dropdown anim-fade" style={{top:"calc(100% + 8px)",left:0}}>
                {Array.from(grouped.entries()).map(([country,items])=>(
                  <div key={country}>
                    <div className="loc-group">{items[0].flag} {country}</div>
                    {items.map((r,i)=>(
                      <div key={i} className="loc-item" onClick={()=>handleSelect(r.city,r.state,r.country)}>
                        <span className="text-base flex-shrink-0">{r.flag}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] font-medium truncate text-white">{r.city}</div>
                          <div className="text-[11px] truncate" style={{color:"var(--w40)"}}>{r.state}, {r.country}</div>
                        </div>
                        <ChevronRight size={9} style={{color:"var(--w40)",flexShrink:0}}/>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
            {showHier && (
              <div style={{position:"absolute",top:"calc(100% + 8px)",left:0,right:0,zIndex:500}}>
                <HierarchicalSearch onSelect={handleSelect} onClose={()=>setShowHier(false)}/>
              </div>
            )}
          </div>

          <div className="flex-1 hidden md:block"/>

          {/* Desktop actions */}
          <div className="hidden sm:flex items-center gap-1.5">
            <Link href="/post-ad" className="btn-brand flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold">
              <Plus size={13}/> Post Ad
            </Link>
            <Link href="/login" className="btn-ghost flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px]">
              <LogIn size={12}/> Sign In
            </Link>
            <Link href="/register" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold transition-all"
              style={{background:"rgba(212,168,67,0.09)",border:"1px solid rgba(212,168,67,0.22)",color:"#d4a843"}}>
              <UserPlus size={12}/> Join
            </Link>
          </div>

          {/* Hamburger — right on mobile */}
          <button onClick={()=>setMobileOpen(!mobileOpen)}
            className="ml-auto sm:hidden glass p-2.5 rounded-xl"
            style={{background:mobileOpen?"rgba(255,31,78,0.12)":"rgba(255,255,255,0.04)"}}>
            {mobileOpen?<X size={18} className="text-white"/>:<Menu size={18} className="text-white"/>}
          </button>
        </div>

        {/* Category strip — desktop */}
        <nav className="hidden md:flex items-center gap-1 pb-2.5 overflow-x-auto no-sb">
          {["All",...CATS].map(cat=>(
            <Link key={cat} href={cat==="All"?"/post-list":`/post-list?cat=${cat}`} className="cat-tab">{cat}</Link>
          ))}
        </nav>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="sm:hidden glass-dark border-t px-4 pb-5 pt-4 space-y-4 anim-down"
          style={{borderColor:"rgba(255,255,255,0.06)"}}>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{color:"var(--w40)"}}/>
            <input type="text" value={query}
              onChange={e=>{onQueryChange(e.target.value);if(e.target.value) setShowDrop(true);}}
              onFocus={()=>{if(!query){setShowHier(true);setShowDrop(false);}}}
              placeholder="Search city, country..."
              className="velvet-input pl-8 pr-4 py-3 rounded-xl text-sm"
            />
            {showDrop && results.length>0 && (
              <div className="loc-dropdown" style={{top:"calc(100% + 6px)"}}>
                {results.slice(0,8).map((r,i)=>(
                  <div key={i} className="loc-item" onClick={()=>handleSelect(r.city,r.state,r.country)}>
                    <span className="text-base">{r.flag}</span>
                    <div className="flex-1">
                      <div className="text-[13px] font-medium text-white">{r.city}</div>
                      <div className="text-[11px]" style={{color:"var(--w40)"}}>{r.state}, {r.country}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/post-ad" onClick={()=>setMobileOpen(false)}
              className="btn-brand py-3 rounded-xl text-sm text-center font-semibold flex items-center justify-center gap-2">
              <Plus size={13}/> Post Ad
            </Link>
            <Link href="/login" onClick={()=>setMobileOpen(false)}
              className="btn-ghost py-3 rounded-xl text-sm text-center flex items-center justify-center gap-2">
              <LogIn size={12}/> Sign In
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {CATS.map(cat=>(
              <Link key={cat} href={`/post-list?cat=${cat}`} onClick={()=>setMobileOpen(false)}
                className="py-2.5 rounded-xl text-[11px] text-center font-medium transition-all text-white"
                style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.07)"}}>
                {cat}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
