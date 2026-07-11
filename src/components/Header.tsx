import React from 'react';
import { Volume2, VolumeX, Maximize2, LogOut, Clock } from 'lucide-react';

interface HeaderProps {
  blueScore: number;
  redScore: number;
  timeLeft: number;
  isMuted: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onQuit: () => void;
}

export default function Header({
  blueScore,
  redScore,
  timeLeft,
  isMuted,
  isFullscreen,
  onToggleMute,
  onToggleFullscreen,
  onQuit
}: HeaderProps) {
  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <header id="game-header" className="w-full bg-white border-b-4 border-slate-200 px-4 py-3 shadow-md flex flex-col md:flex-row items-center justify-between gap-3 shrink-0 select-none">
      {/* Title logo and slogan */}
      <div className="flex items-center gap-2">
        <span className="text-2xl md:text-3xl animate-bounce" style={{ animationDuration: '3s' }}>🏁</span>
        <div>
          <h2 id="header-title" className="text-xl md:text-2xl font-black text-amber-500 tracking-tight drop-shadow-[0_1.5px_0_#d97706] uppercase">
            KÉO CO KIẾN THỨC
          </h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Học mà chơi, chơi mà học</p>
        </div>
      </div>

      {/* Scores and Countdown */}
      <div id="header-score-timer-group" className="flex items-center justify-center gap-4 md:gap-6 bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-2 shadow-inner">
        {/* Blue Team Score */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-extrabold text-sm border-2 border-blue-600 shadow-sm">
            B
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs font-black text-blue-500 uppercase tracking-tight">Đội Xanh</span>
            <span id="score-blue" className="text-2xl font-black text-blue-600 leading-none">{blueScore}</span>
          </div>
        </div>

        {/* Timer */}
        <div id="countdown-timer-box" className="flex flex-col items-center border-x-2 border-dashed border-slate-200 px-4 md:px-6">
          <div className="flex items-center gap-1.5">
            <Clock className={`w-4 h-4 ${timeLeft <= 20 ? 'text-red-500 animate-spin' : 'text-amber-500'}`} style={{ animationDuration: timeLeft <= 20 ? '1s' : '4s' }} />
            <span id="time-left-display" className={`font-mono text-xl md:text-2xl font-black leading-none ${timeLeft <= 20 ? 'text-red-500 animate-pulse scale-105' : 'text-slate-700'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider mt-1">Thời gian</span>
        </div>

        {/* Red Team Score */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <span className="text-xs font-black text-red-500 uppercase tracking-tight">Đội Đỏ</span>
            <span id="score-red" className="text-2xl font-black text-red-600 leading-none">{redScore}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-extrabold text-sm border-2 border-red-600 shadow-sm">
            R
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div id="header-controls" className="flex items-center gap-2">
        <button
          id="btn-mute"
          onClick={onToggleMute}
          title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          className={`p-2.5 rounded-xl border-2 transition-all active:translate-y-0.5 shadow-sm ${
            isMuted 
              ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-400' 
              : 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-600'
          }`}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>

        <button
          id="btn-header-fullscreen"
          onClick={onToggleFullscreen}
          title="Toàn màn hình"
          className="p-2.5 rounded-xl border-2 bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-600 transition-all active:translate-y-0.5 shadow-sm"
        >
          <Maximize2 className="w-5 h-5" />
        </button>

        <button
          id="btn-quit"
          onClick={onQuit}
          title="Thoát trò chơi"
          className="p-2.5 rounded-xl border-2 bg-red-50 hover:bg-red-100 border-red-200 text-red-600 font-extrabold transition-all active:translate-y-0.5 shadow-sm flex items-center gap-1.5"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-bold">Thoát</span>
        </button>
      </div>
    </header>
  );
}
