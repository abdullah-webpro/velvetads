"use client";
import type { Ad } from "@/lib/ads-data";
import { ChevronLeft, ChevronRight, MapPin, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const PALETTES = [
  { bg:["#2a0015","#180022","#08000e"], accent:"#be123c", name:"rose" },
  { bg:["#0a0520","#130832","#060210"], accent:"#7c3aed", name:"violet" },
  { bg:["#001225","#001c36","#000810"], accent:"#0369a1", name:"ocean" },
  { bg:["#1a0e00","#261600","#100800"], accent:"#b45309", name:"amber" },
  { bg:["#001a12","#002518","#000c08"], accent:"#047857", name:"emerald" },
  { bg:["#1a0520","#240830","#0c020e"], accent:"#9d174d", name:"fuchsia" },
  { bg:["#1e0000","#2a0500","#100000"], accent:"#b91c1c", name:"crimson" },
  { bg:["#00101c","#001526","#00080e"], accent:"#0284c7", name:"sky" },
];

// Simulated photo slides with gradient + pattern combos
function getSlides(id:string) {
  const idx = parseInt(id) % PALETTES.length;
  const p = PALETTES[idx];
  return p.bg.map((bg,i)=>({bg,accent:p.accent,pattern:i}));
}

function CardImage({id,title,isOnline,isVip,isVerified,image}:{
  id:string;
  title:string;
  isOnline:boolean;
  isVip:boolean;
  isVerified:boolean;
  image?:string;
}) {
  const [slide,setSlide] = useState(0);
  const [hov,setHov] = useState(false);
  const slides = getSlides(id);

  const prev=(e:React.MouseEvent)=>{e.preventDefault();setSlide(s=>(s-1+slides.length)%slides.length);};
  const next=(e:React.MouseEvent)=>{e.preventDefault();setSlide(s=>(s+1)%slides.length);};

  const patterns = [
    "radial-gradient(circle,rgba(255,255,255,.8) 1px,transparent 0)",
    "linear-gradient(45deg,rgba(255,255,255,.04) 1px,transparent 0)",
    "radial-gradient(ellipse at 30% 70%,rgba(255,255,255,.06) 0%,transparent 60%)",
  ];
  const bgsizes = ["22px 22px","20px 20px","cover"];

  return (
    <div className="relative overflow-hidden w-full"
      style={{aspectRatio:"1/1"}}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}>

      {/* Slider track */}
      <div className="slider-track w-full h-full" style={{width:`${slides.length*100}%`,transform:`translateX(-${(slide/slides.length)*100}%)`}}>
        {slides.map((s,i)=>(
          <div key={i} className="relative h-full flex-shrink-0" style={{width:`${100/slides.length}%`,background:`radial-gradient(ellipse at 35% 30%,${s.accent}40 0%,${s.bg} 65%)`}}>

            {/* ── IMAGE — দেখাবে যদি image URL থাকে ── */}
            {image && (
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-top"
                style={{opacity: 0.92}}
              />
            )}

            {/* Pattern overlay — image না থাকলে দেখাবে */}
            {!image && (
              <div className="absolute inset-0 opacity-[0.045]" style={{backgroundImage:patterns[s.pattern],backgroundSize:bgsizes[s.pattern]}} />
            )}

            {/* Large watermark initial — image না থাকলে দেখাবে */}
            {!image && (
              <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
                <span className="font-ui font-bold" style={{fontSize:"clamp(4rem,12vw,6rem)",lineHeight:1,color:`${s.accent}18`}}>{title.charAt(0)}</span>
              </div>
            )}

            {/* Inner shimmer */}
            <div className="absolute inset-0" style={{background:`linear-gradient(145deg,${s.accent}10 0%,transparent 50%,rgba(0,0,0,0.2) 100%)`}} />
          </div>
        ))}
      </div>

      {/* Slide nav */}
      <button onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center"
        style={{background:"rgba(4,4,8,0.75)",border:"1px solid rgba(255,255,255,0.14)",opacity:hov?1:0,transform:`translateY(-50%) scale(${hov?1:0.8})`,transition:"all .2s"}}>
        <ChevronLeft size={13} color="white" />
      </button>
      <button onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center"
        style={{background:"rgba(4,4,8,0.75)",border:"1px solid rgba(255,255,255,0.14)",opacity:hov?1:0,transform:`translateY(-50%) scale(${hov?1:0.8})`,transition:"all .2s"}}>
        <ChevronRight size={13} color="white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
        {slides.map((_,i)=>(<div key={i} className={`slider-dot ${i===slide?"on":""}`} onClick={e=>{e.preventDefault();setSlide(i);}} />))}
      </div>

      {/* Top badges */}
      <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
        {isVip && <span className="badge-vip"><Star size={7} fill="currentColor" /> VIP</span>}
        {isVerified && <span className="badge-verified"><ShieldCheck size={7} /> Verified</span>}
      </div>

      {/* Online */}
      {isOnline && (
        <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5 px-2 py-1 rounded-lg"
          style={{background:"rgba(4,4,8,0.8)",backdropFilter:"none",border:"1px solid rgba(255,255,255,0.1)"}}>
          <div className="online-dot" style={{width:7,height:7}} />
          <span className="font-mono text-[9px]" style={{color:"#22c55e"}}>ONLINE</span>
        </div>
      )}
    </div>
  );
}

export function AdCardGrid({ad}:{ad:Ad}) {
  const idx = parseInt(ad.id) % PALETTES.length;
  const accent = PALETTES[idx].accent;

  return (
    <Link href={`/`}>
      <article className="ad-card-grid glass-strong rounded-2xl overflow-hidden card-shine">
        <CardImage
          id={ad.id}
          title={ad.title}
          isOnline={ad.isOnline}
          isVip={ad.isVip}
          isVerified={ad.isVerified}
          image={ad.image}
        />

        {/* Bottom gradient overlay on image */}
        <div className="relative px-3.5 pb-3.5 pt-3">
          {/* Price row */}
          <div className="flex items-center justify-between mb-1.5">
            <div>
              <span className="font-display text-xl font-bold" style={{color:"var(--tx0)"}}>${ad.price}</span>
              <span className="font-mono text-[10px] ml-1" style={{color:"var(--tx3)"}}>/{ad.priceUnit}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-ui text-[11px] font-medium px-2 py-0.5 rounded-lg" style={{background:"rgba(255,255,255,0.06)",color:"var(--tx3)",border:"1px solid rgba(255,255,255,0.08)"}}>
                Age {ad.age}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-ui font-semibold text-[14px] mb-1 truncate" style={{color:"var(--tx0)"}}>{ad.title}</h3>

          {/* Location */}
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin size={10} style={{color:accent,flexShrink:0}} />
            <span className="text-[12px] truncate font-ui" style={{color:"var(--tx2)"}}>{ad.city}, {ad.country}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {ad.tags.slice(0,3).map(t=>(
              <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded-md"
                style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.09)",color:"var(--tx2)"}}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}

export function AdCardList({ad}:{ad:Ad}) {
  const idx = parseInt(ad.id) % PALETTES.length;
  const p = PALETTES[idx];

  return (
    <Link href={`/ad/${ad.id}`}>
      <article className="ad-card-list glass-strong rounded-xl overflow-hidden" style={{border:"1px solid rgba(255,255,255,0.12)"}}>
        <div className="flex items-stretch">
          {/* Thumbnail */}
          <div className="w-20 sm:w-24 flex-shrink-0 relative overflow-hidden"
            style={{background:`radial-gradient(ellipse at 35% 30%,${p.accent}45 0%,${p.bg[0]} 70%)`}}>

            {/* ── IMAGE ── */}
            {ad.image && (
              <img
                src={ad.image}
                alt={ad.title}
                className="absolute inset-0 w-full h-full object-cover object-top"
                style={{opacity:0.92}}
              />
            )}

            {!ad.image && (
              <div className="absolute inset-0 flex items-center justify-center select-none">
                <span className="font-ui font-bold" style={{fontSize:"2.5rem",color:`${p.accent}20`}}>{ad.title.charAt(0)}</span>
              </div>
            )}

            {ad.isOnline && <div className="absolute top-2 right-2 online-dot z-10" style={{width:8,height:8}} />}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 p-3 sm:p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex-1 min-w-0">
                  <h3 className="font-ui font-semibold text-[14px] truncate" style={{color:"var(--tx0)"}}>{ad.title}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    {ad.isVip && <span className="badge-vip text-[8px] py-0.5 px-1.5">VIP</span>}
                    {ad.isVerified && <span className="badge-verified text-[8px] py-0.5 px-1.5">✓ Verified</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display text-lg font-bold" style={{color:"var(--tx0)"}}>${ad.price}</div>
                  <div className="font-mono text-[9px]" style={{color:"var(--tx3)"}}>/{ad.priceUnit}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1 text-[12px] font-ui" style={{color:"var(--tx2)"}}>
                  <MapPin size={10} style={{color:p.accent}} />{ad.city}
                </span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded" style={{background:"rgba(255,255,255,0.05)",color:"var(--tx3)"}}>Age {ad.age}</span>
                <span className="font-ui text-[11px] font-medium" style={{color:p.accent}}>{ad.category}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              {ad.tags.slice(0,4).map(t=>(
                <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded"
                  style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",color:"var(--tx2)"}}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function RelatedSlider({ads}:{ads:Ad[]}) {
  const [idx,setIdx] = useState(0);
  const perView = 3;
  const total = ads.length;
  const maxIdx = Math.max(0, total - perView);

  const prev = () => setIdx(i => Math.max(0, i-1));
  const next = () => setIdx(i => Math.min(maxIdx, i+1));

  const itemWidthPct = 100 / perView;
  const gapPx = 12;
  const translateX = `calc(-${idx * itemWidthPct}% - ${idx * gapPx}px)`;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="section-label" style={{color:"#fff"}}>Similar Listings</span>
        <div className="flex gap-1.5">
          <button onClick={prev} disabled={idx===0}
            className="w-8 h-8 glass rounded-xl flex items-center justify-center disabled:opacity-25 transition-all hover:glass-md">
            <ChevronLeft size={14} style={{color:"var(--tx2)"}} />
          </button>
          <button onClick={next} disabled={idx>=maxIdx}
            className="w-8 h-8 glass rounded-xl flex items-center justify-center disabled:opacity-25 transition-all hover:glass-md">
            <ChevronRight size={14} style={{color:"var(--tx2)"}} />
          </button>
        </div>
      </div>
      <div className="related-slider-container">
        <div
          className="related-slider-track"
          style={{transform:`translateX(${translateX})`}}
        >
          {ads.map(a=>{
            const pi = parseInt(a.id)%PALETTES.length;
            const p = PALETTES[pi];
            return (
              <div key={a.id} className="related-slider-item">
                <Link href={`/ad/${a.id}`}>
                  <div className="glass rounded-xl overflow-hidden hover:glass-md transition-all group">
                    <div className="relative overflow-hidden" style={{aspectRatio:"1/1",background:`radial-gradient(ellipse at 35% 30%,${p.accent}40 0%,${p.bg[0]} 70%)`}}>

                      {/* ── IMAGE ── */}
                      {a.image && (
                        <img
                          src={a.image}
                          alt={a.title}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                          style={{opacity:0.92}}
                        />
                      )}

                      {!a.image && (
                        <div className="absolute inset-0 flex items-center justify-center select-none">
                          <span className="font-ui font-bold" style={{fontSize:"3rem",color:`${p.accent}20`}}>{a.title.charAt(0)}</span>
                        </div>
                      )}

                      {a.isVip && <span className="absolute top-2 left-2 badge-vip text-[8px] z-10">VIP</span>}
                    </div>
                    <div className="p-2.5">
                      <p className="font-ui text-[12px] font-semibold truncate" style={{color:"#fff"}}>{a.title}</p>
                      <p className="font-mono text-[10px] mt-0.5" style={{color:"var(--tx3)"}}>${a.price}/{a.priceUnit}</p>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}