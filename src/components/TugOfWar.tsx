import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface TugOfWarProps {
  pullOffset: number; // ranges from -3 (fully Blue) to +3 (fully Red)
  lastPuller: 'blue' | 'red' | null;
}

export default function TugOfWar({ pullOffset, lastPuller }: TugOfWarProps) {
  const [isPulling, setIsPulling] = useState(false);
  const [showDust, setShowDust] = useState(false);

  // Trigger animations when pullOffset or lastPuller changes
  useEffect(() => {
    if (lastPuller) {
      setIsPulling(true);
      setShowDust(true);
      const timer = setTimeout(() => {
        setIsPulling(false);
        setShowDust(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [pullOffset, lastPuller]);

  // Convert offset to percentage for the progress bar (from -3 to +3)
  // -3 -> 0%, 0 -> 50%, +3 -> 100%
  const offsetPercent = ((pullOffset + 3) / 6) * 100;

  // Render pulling offset dots/ticks for the force bar
  const ticks = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <div id="tug-of-war-arena" className="w-full bg-emerald-50 border-4 border-emerald-400 rounded-3xl p-4 flex flex-col items-center justify-between shadow-[0_8px_0_0_#10b981] relative overflow-hidden min-h-[380px] md:min-h-[440px]">
      
      {/* Dynamic Grid Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      {/* 🎀 FORCE PULL BAR (Thanh lực kéo) */}
      <div className="w-full bg-white border-2 border-slate-200 rounded-2xl p-3 shadow-inner z-10 select-none">
        <div className="flex justify-between items-center text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1">
          <span className="text-blue-500">🔵 Thắng thế Xanh</span>
          <span className="text-slate-500">Cân bằng</span>
          <span className="text-red-500">Thắng thế Đỏ 🔴</span>
        </div>

        {/* Bar track container */}
        <div className="relative h-6 bg-slate-100 rounded-full border-2 border-slate-200 overflow-visible flex items-center">
          {/* Blue half force bar */}
          <div 
            className="absolute left-0 top-0 bottom-0 bg-blue-400 rounded-l-full transition-all duration-500"
            style={{ width: `${Math.max(0, 50 - (pullOffset / 3) * 50)}%` }}
          />
          {/* Red half force bar */}
          <div 
            className="absolute right-0 top-0 bottom-0 bg-red-400 rounded-r-full transition-all duration-500"
            style={{ width: `${Math.max(0, 50 + (pullOffset / 3) * 50)}%` }}
          />

          {/* Central Anchor Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 z-10"></div>

          {/* Scale ticks */}
          <div className="absolute inset-0 flex justify-between px-4 items-center z-10 pointer-events-none">
            {ticks.map((tick) => (
              <span 
                key={tick} 
                className={`text-[9px] font-black w-3 h-3 flex items-center justify-center rounded-full ${
                  tick === pullOffset 
                    ? 'text-white' 
                    : tick === 0 
                    ? 'text-slate-500 font-bold' 
                    : 'text-slate-300'
                }`}
              >
                {tick === 0 ? '•' : Math.abs(tick)}
              </span>
            ))}
          </div>

          {/* 🎀 Sliding Bow Marker */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-2xl z-20 transition-all duration-500 ease-out animate-bounce"
            style={{ left: `${offsetPercent}%`, animationDuration: isPulling ? '0.3s' : '2s' }}
          >
            🎀
          </div>
        </div>
      </div>

      {/* 🏃 ACTIVE TUG OF WAR DRAWING (SVG-Based Cartoon) */}
      <div className="w-full flex-1 flex flex-col justify-center items-center relative py-4">
        
        {/* Sky / Clouds background cues */}
        <div className="absolute top-4 left-4 text-slate-300/40 text-xl font-bold select-none">☁️</div>
        <div className="absolute top-8 right-6 text-slate-300/40 text-xl font-bold select-none">☁️</div>

        <svg 
          viewBox="0 0 500 220" 
          className={`w-full max-w-[460px] h-auto drop-shadow-md select-none transition-transform duration-300 ${
            isPulling ? 'animate-rumble' : ''
          }`}
        >
          {/* Green grass/dirt ground line */}
          <rect x="0" y="180" width="500" height="40" fill="#a7f3d0" rx="10" />
          <line x1="250" y1="160" x2="250" y2="200" stroke="#10b981" strokeWidth="6" strokeDasharray="4 2" />

          {/* Dust clouds at feet (appears on pulls) */}
          {showDust && (
            <g className="animate-fade-in">
              {/* Left dust cloud */}
              <circle cx="150" cy="175" r="12" fill="#e2e8f0" opacity="0.8" className="animate-ping" />
              <circle cx="165" cy="180" r="8" fill="#cbd5e1" opacity="0.6" />
              {/* Right dust cloud */}
              <circle cx="350" cy="175" r="12" fill="#e2e8f0" opacity="0.8" className="animate-ping" />
              <circle cx="335" cy="180" r="8" fill="#cbd5e1" opacity="0.6" />
            </g>
          )}

          {/* Dynamic calculations for moving the rope and center marker */}
          {/* pullOffset translates to horizontal displacement. Max displacement is ±60px */}
          {(() => {
            const shiftX = pullOffset * 22; // max ±66px shift
            const ropeY = 130;

            return (
              <g>
                {/* 1. Tension Strain Lines (Only when pulling) */}
                {isPulling && (
                  <g stroke="#ef4444" strokeWidth="1.5" opacity="0.75" strokeDasharray="3 3">
                    <line x1="80" y1={ropeY - 10} x2="420" y2={ropeY - 10} className="animate-pulse" />
                    <line x1="80" y1={ropeY + 10} x2="420" y2={ropeY + 10} className="animate-pulse" />
                  </g>
                )}

                {/* 2. Main Tug Rope */}
                <path 
                  d={`M 20,${ropeY} L 480,${ropeY}`} 
                  stroke="#b45309" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                  strokeDasharray="12 4"
                  className={`transition-all duration-500 ease-out ${isPulling ? 'animate-vibrate' : ''}`}
                  style={{ transform: `translateX(${shiftX}px)`, transformOrigin: 'center' }}
                />

                {/* 3. Center Ribbon on Rope */}
                <g 
                  className="transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(${shiftX}px)` }}
                >
                  {/* Knot */}
                  <circle cx="250" cy={ropeY} r="7" fill="#ef4444" />
                  {/* Bow left wing */}
                  <path d={`M 250,${ropeY} Q 235,${ropeY - 15} 238,${ropeY}`} fill="#ef4444" />
                  {/* Bow right wing */}
                  <path d={`M 250,${ropeY} Q 265,${ropeY - 15} 262,${ropeY}`} fill="#ef4444" />
                  {/* Hanging ribbons */}
                  <line x1="250" y1={ropeY} x2="243" y2={ropeY + 20} stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                  <line x1="250" y1={ropeY} x2="257" y2={ropeY + 20} stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                </g>

                {/* 4. BLUE TEAM CHARACTERS (Left side) */}
                {/* As offset shifts right, they lean forward (losing). As offset shifts left, they lean back (winning). */}
                <g 
                  id="blue-team-graphics"
                  className="transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(${shiftX}px)` }}
                >
                  {/* Blue Kid 1 (Anchor - Back) */}
                  <g className={isPulling && lastPuller === 'blue' ? 'animate-pull-back' : ''}>
                    {/* Body/Shirt */}
                    <path d="M 90,130 L 105,175 L 80,175 Z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="95" cy="110" r="14" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
                    {/* Face / Sweat */}
                    <circle cx="98" cy="108" r="2" fill="#1e293b" />
                    <circle cx="104" cy="108" r="2" fill="#1e293b" />
                    <path d="M 97,116 Q 102,112 105,116" stroke="#1e293b" strokeWidth="2" fill="none" />
                    {/* Blue Cap */}
                    <path d="M 83,105 Q 95,90 107,105 Z" fill="#2563eb" />
                    <rect x="100" y="100" width="12" height="3" fill="#1d4ed8" rx="1" />
                    {/* Hands gripping rope */}
                    <circle cx="108" cy={ropeY} r="5" fill="#fdba74" stroke="#1d4ed8" strokeWidth="1.5" />
                  </g>

                  {/* Blue Kid 2 (Middle) */}
                  <g className={isPulling && lastPuller === 'blue' ? 'animate-pull-back-delay-1' : ''}>
                    {/* Body */}
                    <path d="M 135,130 L 150,175 L 125,175 Z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="140" cy="110" r="14" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
                    {/* Face */}
                    <circle cx="143" cy="108" r="2" fill="#1e293b" />
                    <circle cx="149" cy="108" r="2" fill="#1e293b" />
                    <path d="M 142,117 Q 146,112 150,117" stroke="#1e293b" strokeWidth="2" fill="none" />
                    {/* Hair / Yellow pig-tails */}
                    <circle cx="126" cy="105" r="5" fill="#eab308" />
                    <circle cx="154" cy="105" r="5" fill="#eab308" />
                    {/* Hands */}
                    <circle cx="152" cy={ropeY} r="5" fill="#fbcfe8" stroke="#1d4ed8" strokeWidth="1.5" />
                  </g>

                  {/* Blue Kid 3 (Front) */}
                  <g className={isPulling && lastPuller === 'blue' ? 'animate-pull-back-delay-2' : ''}>
                    {/* Body */}
                    <path d="M 180,130 L 195,175 L 170,175 Z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="185" cy="110" r="14" fill="#fde047" stroke="#a16207" strokeWidth="2" />
                    {/* Face / Grimace */}
                    <circle cx="188" cy="108" r="2" fill="#1e293b" />
                    <circle cx="194" cy="108" r="2" fill="#1e293b" />
                    <line x1="187" y1="116" x2="195" y2="116" stroke="#1e293b" strokeWidth="2" />
                    {/* Glasses */}
                    <circle cx="188" cy="108" r="4" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                    <circle cx="194" cy="108" r="4" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                    <line x1="190" y1="108" x2="192" y2="108" stroke="#1e293b" strokeWidth="1.5" />
                    {/* Hands */}
                    <circle cx="197" cy={ropeY} r="5" fill="#fde047" stroke="#1d4ed8" strokeWidth="1.5" />
                  </g>
                </g>

                {/* 5. RED TEAM CHARACTERS (Right side) */}
                <g 
                  id="red-team-graphics"
                  className="transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(${shiftX}px)` }}
                >
                  {/* Red Kid 1 (Front) */}
                  <g className={isPulling && lastPuller === 'red' ? 'animate-pull-back' : ''}>
                    {/* Body */}
                    <path d="M 320,130 L 305,175 L 330,175 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="315" cy="110" r="14" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
                    {/* Face */}
                    <circle cx="306" cy="108" r="2" fill="#1e293b" />
                    <circle cx="312" cy="108" r="2" fill="#1e293b" />
                    <path d="M 305,116 Q 309,112 313,116" stroke="#1e293b" strokeWidth="2" fill="none" />
                    {/* Cap */}
                    <path d="M 303,105 Q 315,90 327,105 Z" fill="#dc2626" />
                    <rect x="293" y="100" width="12" height="3" fill="#b91c1c" rx="1" />
                    {/* Hands */}
                    <circle cx="303" cy={ropeY} r="5" fill="#fbcfe8" stroke="#b91c1c" strokeWidth="1.5" />
                  </g>

                  {/* Red Kid 2 (Middle) */}
                  <g className={isPulling && lastPuller === 'red' ? 'animate-pull-back-delay-1' : ''}>
                    {/* Body */}
                    <path d="M 365,130 L 350,175 L 375,175 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="360" cy="110" r="14" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
                    {/* Face */}
                    <circle cx="351" cy="108" r="2" fill="#1e293b" />
                    <circle cx="357" cy="108" r="2" fill="#1e293b" />
                    <path d="M 350,116 Q 354,112 358,116" stroke="#1e293b" strokeWidth="2" fill="none" />
                    {/* Hair */}
                    <path d="M 346,105 Q 360,94 374,105" fill="none" stroke="#1e293b" strokeWidth="3" />
                    {/* Hands */}
                    <circle cx="348" cy={ropeY} r="5" fill="#fed7aa" stroke="#b91c1c" strokeWidth="1.5" />
                  </g>

                  {/* Red Kid 3 (Anchor - Back) */}
                  <g className={isPulling && lastPuller === 'red' ? 'animate-pull-back-delay-2' : ''}>
                    {/* Body */}
                    <path d="M 410,130 L 395,175 L 420,175 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
                    {/* Head */}
                    <circle cx="405" cy="110" r="14" fill="#fde047" stroke="#a16207" strokeWidth="2" />
                    {/* Face */}
                    <circle cx="396" cy="108" r="2" fill="#1e293b" />
                    <circle cx="402" cy="108" r="2" fill="#1e293b" />
                    <line x1="395" y1="116" x2="403" y2="116" stroke="#1e293b" strokeWidth="2" />
                    {/* Cap backward */}
                    <path d="M 393,110 Q 405,95 417,110 Z" fill="#9a3412" />
                    <rect x="415" y="105" width="8" height="3" fill="#7c2d12" rx="1" />
                    {/* Hands */}
                    <circle cx="393" cy={ropeY} r="5" fill="#fde047" stroke="#b91c1c" strokeWidth="1.5" />
                  </g>
                </g>
              </g>
            );
          })()}
        </svg>

        {/* Floating feedback tag on pull */}
        {isPulling && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 border-2 border-amber-500 px-4 py-1.5 rounded-full text-white font-extrabold text-xs shadow-md flex items-center gap-1.5 animate-scale-up select-none">
            <Sparkles className="w-4 h-4 text-white animate-spin" />
            <span>KÉOOOO!</span>
          </div>
        )}
      </div>

      {/* Decorative Floor Board Label */}
      <div className="w-full text-center py-1.5 bg-emerald-100/60 rounded-xl border border-emerald-200">
        <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
          Sân Thi Đấu Kéo Co Trí Tuệ
        </span>
      </div>
    </div>
  );
}
