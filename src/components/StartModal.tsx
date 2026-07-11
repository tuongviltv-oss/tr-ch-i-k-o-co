import React from 'react';
import { Play, Maximize2, Trophy, Clock, FileText, ShieldAlert, Gamepad2 } from 'lucide-react';

interface StartModalProps {
  onStart: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function StartModal({ onStart, isFullscreen, onToggleFullscreen }: StartModalProps) {
  return (
    <div id="start-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-50/70 backdrop-blur-md">
      <div 
        id="start-modal-container"
        className="w-full max-w-2xl bg-white border-4 border-amber-400 rounded-3xl shadow-[0_12px_0_0_#f59e0b] p-6 md:p-8 text-slate-800 relative overflow-hidden flex flex-col items-center"
      >
        {/* Colorful background circles */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-blue-100 rounded-full opacity-60 pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-red-100 rounded-full opacity-60 pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Decorative Top Banner */}
        <div className="bg-amber-400 text-white font-black text-xs md:text-sm px-6 py-2 rounded-full uppercase tracking-wider mb-4 shadow-sm animate-bounce">
          Trò chơi trí tuệ học đường
        </div>

        {/* Title */}
        <h1 id="game-title-logo" className="text-4xl md:text-5xl font-black text-amber-500 text-center mb-6 drop-shadow-[0_3px_0_#d97706] tracking-tight flex items-center justify-center gap-2">
          🏁 KÉO CO KIẾN THỨC
        </h1>

        {/* Instruction list */}
        <div id="rules-box" className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 md:p-6 mb-6 space-y-3.5 shadow-inner">
          <h3 className="text-center text-lg font-bold text-slate-700 border-b border-dashed border-slate-200 pb-2">
            📋 THỂ LỆ THI ĐẤU
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm md:text-base font-semibold text-slate-600">
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
              <Clock className="w-6 h-6 text-indigo-500 shrink-0" />
              <span>Thời gian: <strong className="text-indigo-600">120 giây</strong></span>
            </div>
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
              <Trophy className="w-6 h-6 text-yellow-500 shrink-0" />
              <span>Đạt <strong className="text-yellow-600">3 điểm</strong> trước = THẮNG NGAY</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
              <FileText className="w-6 h-6 text-emerald-500 shrink-0" />
              <span>Mỗi đội có <strong className="text-emerald-600">6 câu hỏi</strong> riêng</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
              <ShieldAlert className="w-6 h-6 text-red-500 shrink-0" />
              <span>Sai: <strong className="text-red-600">Đóng băng 3 giây</strong> ❄️</span>
            </div>
          </div>
          <div className="flex items-center gap-3 justify-center text-center bg-amber-50 p-2.5 rounded-xl border border-amber-100 text-sm md:text-base text-amber-800 font-bold">
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>Chạm hoặc bấm vào đáp án để trả lời tức thì!</span>
          </div>
        </div>

        {/* VS Team Indicator */}
        <div id="team-versus-indicator" className="flex items-center justify-center gap-6 md:gap-10 mb-8 w-full max-w-md">
          <div className="flex flex-col items-center bg-blue-50 border-2 border-blue-400 p-4 rounded-2xl w-32 shadow-[0_4px_0_0_#60a5fa] animate-pulse">
            <span className="text-3xl">🔵</span>
            <span className="font-extrabold text-blue-600 text-sm mt-1">ĐỘI XANH</span>
          </div>
          
          <div className="font-black text-2xl md:text-3xl text-slate-400 italic">VS</div>
          
          <div className="flex flex-col items-center bg-red-50 border-2 border-red-400 p-4 rounded-2xl w-32 shadow-[0_4px_0_0_#f87171] animate-pulse">
            <span className="text-3xl">🔴</span>
            <span className="font-extrabold text-red-600 text-sm mt-1">ĐỘI ĐỎ</span>
          </div>
        </div>

        {/* Buttons Row */}
        <div id="start-actions" className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
          <button
            id="btn-toggle-fullscreen"
            onClick={onToggleFullscreen}
            className="flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-700 font-bold rounded-2xl shadow-[0_4px_0_0_#cbd5e1] transition-all hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#cbd5e1] active:translate-y-[4px] active:shadow-none"
          >
            <Maximize2 className="w-5 h-5" />
            <span>{isFullscreen ? 'Cửa sổ' : 'Toàn màn hình'}</span>
          </button>
          
          <button
            id="btn-start-game"
            onClick={onStart}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-lg rounded-2xl border-2 border-amber-600 shadow-[0_6px_0_0_#d97706] transition-all hover:translate-y-[2px] hover:shadow-[0_4px_0_0_#d97706] active:translate-y-[6px] active:shadow-none cursor-pointer"
          >
            <Play className="w-6 h-6 fill-current" />
            <span>BẮT ĐẦU CHƠI</span>
          </button>
        </div>
      </div>
    </div>
  );
}
