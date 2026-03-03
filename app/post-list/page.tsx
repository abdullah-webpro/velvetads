"use client";
import { useState, useEffect, useRef, Suspense, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AdCardGrid, AdCardList } from "@/components/ads/AdCard";
import { MOCK_ADS, CATEGORIES, filterAds, type SortOption } from "@/lib/ads-data";
import { WORLD_DATA } from "@/lib/world-data";
import Link from "next/link";
import { LayoutGrid, List, SlidersHorizontal, X, MapPin, ChevronRight, Plus, LogIn, Home, User } from "lucide-react";
import MobileBar from "@/components/layout/MobileBar";

const PER_PAGE = 12;
interface LocResult { flag:string; country:string; state:string; city:string }

const POPULAR_LOCS:LocResult[] = [
  {flag:"🇺🇸",country:"United States",state:"New York",city:"New York City"},
  {flag:"🇺🇸",country:"United States",state:"California",city:"Los Angeles"},
  {flag:"🇺🇸",country:"United States",state:"Florida",city:"Miami"},
  {flag:"🇺🇸",country:"United States",state:"Nevada",city:"Las Vegas"},
  {flag:"🇺🇸",country:"United States",state:"Illinois",city:"Chicago"},
  {flag:"🇺🇸",country:"United States",state:"Texas",city:"Houston"},
  {flag:"🇬🇧",country:"United Kingdom",state:"England",city:"London"},
  {flag:"🇨🇦",country:"Canada",state:"Ontario",city:"Toronto"},
];

function searchLoc(q:string):LocResult[] {
  if (!q) return POPULAR_LOCS;
  const query = q.toLowerCase();
  const out:LocResult[] = [];
  for (const c of WORLD_DATA) {
    for (const [state,cities] of Object.entries(c.states)) {
      for (const city of cities) {
        if (city.toLowerCase().includes(query)||state.toLowerCase().includes(query)||c.name.toLowerCase().includes(query)) {
          out.push({flag:c.flag,country:c.name,state,city});
          if (out.length>=12) return out;
        }
      }
    }
  }
  return out;
}

function BrowseContent() {
  const sp = useSearchParams();
  const [view,setView] = useState<"grid"|"list">("grid");
  const [filters,setFilters] = useState({
    category: sp.get("cat")||"All",
    city: sp.get("city")||"",
    country: sp.get("country")||"",
    minAge:18, maxAge:99,
    minPrice:0, maxPrice:9999,
    verifiedOnly:false, vipOnly:false, onlineOnly:false, withPhotos:false,
    sort:"newest" as SortOption,
  });
  const [locQ,setLocQ] = useState(sp.get("city")||"");
  const [locRes,setLocRes] = useState<LocResult[]>(POPULAR_LOCS);
  const [showLoc,setShowLoc] = useState(false);
  const [sideOpen,setSideOpen] = useState(false);
  const [page,setPage] = useState(1);
  const locRef = useRef<HTMLDivElement>(null);

  const filtered = filterAds(MOCK_ADS,filters);
  const vip = filtered.filter(a=>a.isVip);
  const regular = filtered.filter(a=>!a.isVip);
  const activeCount = [
    filters.category!=="All",!!filters.city,
    filters.minAge>18||filters.maxAge<99,
    filters.minPrice>0||filters.maxPrice<9999,
    filters.verifiedOnly,filters.vipOnly,filters.onlineOnly,
  ].filter(Boolean).length;

  useEffect(()=>{
    const cat=sp.get("cat"),city=sp.get("city"),country=sp.get("country");
    if(cat) setFilters(f=>({...f,category:cat}));
    if(city){setFilters(f=>({...f,city}));setLocQ(city);}
    if(country) setFilters(f=>({...f,country}));
  },[sp]);

  const onLocChange = useCallback((q:string)=>{
    setLocQ(q);
    setLocRes(searchLoc(q));
    setShowLoc(true);
    if(!q) setFilters(f=>({...f,city:"",country:""}));
  },[]);

  useEffect(()=>{
    const h=(e:MouseEvent)=>{if(locRef.current&&!locRef.current.contains(e.target as Node)) setShowLoc(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);

  const setF=(k:string,v:unknown)=>{setFilters(f=>({...f,[k]:v}));setPage(1);};
  const clearAll=()=>{
    setFilters({category:"All",city:"",country:"",minAge:18,maxAge:99,minPrice:0,maxPrice:9999,
      verifiedOnly:false,vipOnly:false,onlineOnly:false,withPhotos:false,sort:"newest"});
    setLocQ("");setLocRes(POPULAR_LOCS);setPage(1);
  };
  const selectLoc=(city:string,country:string)=>{
    setLocQ(city);setFilters(f=>({...f,city,country}));setShowLoc(false);setPage(1);
  };

  const Toggle=({value,onChange}:{value:boolean,onChange:()=>void})=>(
    <button type="button" className={`toggle-track ${value?"active":""}`} onClick={onChange} aria-pressed={value}>
      <div className="toggle-thumb"/>
    </button>
  );

  const CheckIcon=()=>(
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
      <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  // Sidebar content — inline to keep state access
  const SidebarContent=()=>(
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="section-label">Filters {activeCount>0&&<span className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold ml-1" style={{background:"var(--brand)",color:"#fff"}}>{activeCount}</span>}</span>
        {activeCount>0&&<button onClick={clearAll} className="font-mono text-[9px] tracking-wider" style={{color:"var(--brand)"}}>CLEAR ALL</button>}
      </div>

      {/* Location */}
      <div ref={locRef} className="relative">
        <label className="section-label block mb-2">Location</label>
        <div className="relative">
          <MapPin size={12} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{color:"var(--tx3)"}}/>
          <input
            type="text" value={locQ}
            onChange={e=>onLocChange(e.target.value)}
            onFocus={()=>setShowLoc(true)}
            placeholder="City, state, country..."
            className="velvet-input pl-8 pr-7 py-2.5 rounded-xl"
            style={{fontSize:"clamp(12px,2vw,14px)"}}
          />
          {locQ&&(
            <button className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100"
              onClick={()=>{setLocQ("");setFilters(f=>({...f,city:"",country:""}));setLocRes(POPULAR_LOCS);}}>
              <X size={11} style={{color:"var(--tx2)"}}/>
            </button>
          )}
        </div>
        {showLoc&&(
          <div className="loc-dropdown">
            <div className="loc-group">{locQ?"🔍 Results":"🌍 Popular"}</div>
            {locRes.length===0&&locQ&&<div className="px-4 py-3 text-sm text-center" style={{color:"var(--tx3)"}}>No results</div>}
            {locRes.map((r,i)=>(
              <div key={i} className="loc-item" onClick={()=>selectLoc(r.city,r.country)}>
                <span className="text-base flex-shrink-0">{r.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate text-white" style={{fontSize:"clamp(12px,2vw,13px)"}}>{r.city}</div>
                  <div className="truncate" style={{fontSize:"clamp(10px,1.6vw,11px)",color:"var(--tx3)"}}>{r.state}, {r.country}</div>
                </div>
                <ChevronRight size={9} style={{color:"var(--tx3)",flexShrink:0}}/>
              </div>
            ))}
          </div>
        )}
        {filters.city&&(
          <div className="mt-2 px-2.5 py-1.5 rounded-lg glass-brand flex items-center gap-1.5">
            <MapPin size={9} style={{color:"var(--brand)"}}/>
            <span className="font-mono" style={{fontSize:"clamp(9px,1.5vw,10px)",color:"var(--brand)"}}>{filters.city}</span>
          </div>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="section-label block mb-2">Category</label>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(cat=>(
            <button key={cat} onClick={()=>setF("category",cat)}
              className={`cat-tab ${filters.category===cat?"active":""}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Age Range — FIXED: use .input-row to prevent overflow */}
      <div>
        <label className="section-label block mb-2">Age Range</label>
        <div className="input-row">
          <input type="number" min="18" max="99" value={filters.minAge}
            onChange={e=>setF("minAge",parseInt(e.target.value)||18)}
            className="velvet-input"/>
          <span className="input-sep">–</span>
          <input type="number" min="18" max="99" value={filters.maxAge}
            onChange={e=>setF("maxAge",parseInt(e.target.value)||99)}
            className="velvet-input"/>
        </div>
      </div>

      {/* Price Range — FIXED */}
      <div>
        <label className="section-label block mb-2">Price / hr ($)</label>
        <div className="input-row">
          <input type="number" min="0" value={filters.minPrice||""}
            onChange={e=>setF("minPrice",parseInt(e.target.value)||0)}
            placeholder="Min" className="velvet-input"/>
          <span className="input-sep">–</span>
          <input type="number" min="0" value={filters.maxPrice===9999?"":filters.maxPrice}
            onChange={e=>setF("maxPrice",parseInt(e.target.value)||9999)}
            placeholder="Max" className="velvet-input"/>
        </div>
      </div>

      {/* Toggles */}
      <div>
        <label className="section-label block mb-3">Quick Filters</label>
        <div className="space-y-3">
          {[
            {k:"verifiedOnly",l:"Verified Only"},
            {k:"vipOnly",l:"VIP Only"},
            {k:"onlineOnly",l:"Online Now"},
            {k:"withPhotos",l:"With Photos"},
          ].map(item=>(
            <div key={item.k} className="flex items-center justify-between gap-3">
              <span className="font-ui" style={{fontSize:"clamp(12px,2vw,14px)",color:(filters as Record<string,unknown>)[item.k]?"#fff":"var(--tx2)"}}>{item.l}</span>
              <Toggle value={(filters as Record<string,unknown>)[item.k] as boolean}
                onChange={()=>setF(item.k,!(filters as Record<string,unknown>)[item.k])}/>
            </div>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="section-label block mb-2">Sort By</label>
        <select value={filters.sort} onChange={e=>setF("sort",e.target.value)}
          className="velvet-input px-3 py-2.5 rounded-xl appearance-none cursor-pointer">
          <option value="newest">Newest First</option>
          <option value="popular">Most Popular</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="online">Online Now First</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{background:"var(--bg)"}}>
      {/* Ambient */}
      <div className="ambient-bg" aria-hidden>
        <div className="ambient-blob" style={{width:500,height:500,top:-100,left:-100,background:"rgba(255,31,78,0.055)"}}/>
        <div className="ambient-blob" style={{width:400,height:400,top:"40%",right:-100,background:"rgba(212,168,67,0.04)"}}/>
      </div>

      <Navbar/>

      {/* Page header */}
      <div className="relative border-b" style={{borderColor:"rgba(255,255,255,0.07)"}}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-5 sm:py-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="section-label mb-1.5">Home</div>
              <h1 className="font-ui font-bold text-white" style={{fontSize:"clamp(1.4rem,4vw,2rem)"}}>
                {filters.city?`Escorts in ${filters.city}`:filters.category!=="All"?`${filters.category} Escorts`:"All Listings"}
              </h1>
              <p className="mt-1" style={{fontSize:"clamp(12px,2vw,14px)",color:"var(--tx2)"}}>
                <span className="font-semibold" style={{color:"var(--brand)"}}>{filtered.length}</span> verified listings
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Grid/List toggle */}
              <div className="flex items-center glass rounded-xl p-1">
                {(["grid","list"] as const).map(v=>(
                  <button key={v} onClick={()=>setView(v)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background:view===v?"linear-gradient(135deg,var(--brand),var(--brand-dark))":"transparent",
                      color:view===v?"#fff":"var(--tx2)",
                      boxShadow:view===v?"0 2px 8px rgba(255,31,78,0.28)":"none",
                    }}>
                    {v==="grid"?<><LayoutGrid size={12}/> Grid</>:<><List size={12}/> List</>}
                  </button>
                ))}
              </div>
              {/* Filters btn mobile */}
              <button onClick={()=>setSideOpen(true)}
                className="lg:hidden btn-ghost flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{fontSize:"clamp(12px,2vw,13px)"}}>
                <SlidersHorizontal size={13}/> Filters
                {activeCount>0&&<span className="w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center" style={{background:"var(--brand)",color:"#fff"}}>{activeCount}</span>}
              </button>
              <Link href="/post-ad"
                className="btn-brand hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold"
                style={{fontSize:"clamp(12px,2vw,13px)"}}>
                <Plus size={13}/> Post Ad
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-5">
        <div className="flex gap-5">

          {/* SIDEBAR — desktop sticky, mobile fullscreen overlay */}
          {sideOpen&&(
            <div className="fixed inset-0 z-50 lg:hidden" style={{background:"rgba(9,9,14,0.96)"}}>
              <div className="flex items-center justify-between px-4 py-4 border-b" style={{borderColor:"rgba(255,255,255,0.07)"}}>
                <span className="font-ui font-semibold text-white text-base">Filters</span>
                <button onClick={()=>setSideOpen(false)} className="glass p-2 rounded-xl">
                  <X size={16} className="text-white"/>
                </button>
              </div>
              <div className="overflow-y-auto h-[calc(100vh-130px)] p-4">
                <SidebarContent/>
              </div>
              <div className="px-4 pb-4 pt-2 border-t" style={{borderColor:"rgba(255,255,255,0.07)"}}>
                <button onClick={()=>setSideOpen(false)}
                  className="btn-brand w-full py-3.5 rounded-xl font-semibold text-sm">
                  Show {filtered.length} Results
                </button>
              </div>
            </div>
          )}
          <aside className="hidden lg:block w-64 xl:w-72 shrink-0">
            <div className="glass-strong rounded-2xl sticky top-24" style={{maxHeight:"calc(100vh - 120px)",display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div className="sidebar-scroll p-5" style={{flex:1,overflowY:"auto",maxHeight:"calc(100vh - 120px)"}}>
                <SidebarContent/>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <main className="flex-1 min-w-0">
            {filtered.length===0?(
              <div className="text-center py-20">
                <p className="text-4xl mb-4 opacity-40">◈</p>
                <h3 className="font-ui font-bold text-white text-xl mb-2">No results found</h3>
                <p className="text-sm mb-5" style={{color:"var(--tx2)"}}>Try different filters or a new location</p>
                <button onClick={clearAll} className="btn-brand px-6 py-2.5 rounded-xl text-sm font-semibold">Clear Filters</button>
              </div>
            ):(
              <>
                {vip.length>0&&(
                  <div className="mb-7">
                    <div className="divider-ornament mb-4">
                      <span className="section-label text-gradient-gold">★ VIP Featured</span>
                    </div>
                    {view==="grid"
                      ?<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">{vip.map(a=><AdCardGrid key={a.id} ad={a}/>)}</div>
                      :<div>{vip.map(a=><AdCardList key={a.id} ad={a}/>)}</div>}
                  </div>
                )}
                {regular.length>0&&(
                  <div>
                    {vip.length>0&&<div className="divider-ornament mb-4"><span className="section-label">All Listings</span></div>}
                    {view==="grid"
                      ?<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">{regular.slice(0,page*PER_PAGE).map(a=><AdCardGrid key={a.id} ad={a}/>)}</div>
                      :<div>{regular.slice(0,page*PER_PAGE).map(a=><AdCardList key={a.id} ad={a}/>)}</div>}
                  </div>
                )}
                {regular.length>page*PER_PAGE&&(
                  <div className="text-center mt-7">
                    <button onClick={()=>setPage(p=>p+1)} className="btn-ghost px-8 py-3 rounded-xl text-sm font-medium">Load More</button>
                  </div>
                )}
                <p className="text-center font-mono mt-5" style={{fontSize:"clamp(9px,1.5vw,10px)",color:"var(--tx4)"}}>
                  {Math.min(page*PER_PAGE+vip.length,filtered.length)} / {filtered.length}
                </p>
              </>
            )}
          </main>
        </div>
      </div>

      {/* ── iPhone-style Mobile Bottom Bar with smooth sliding indicator ── */}
      <MobileBar activeTab="home" onFiltersClick={()=>setSideOpen(true)} />

      <Footer/>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{background:"var(--bg)"}}>
        <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{borderColor:"rgba(255,31,78,0.25)",borderTopColor:"var(--brand)"}}/>
      </div>
    }>
      <BrowseContent/>
    </Suspense>
  );
}
