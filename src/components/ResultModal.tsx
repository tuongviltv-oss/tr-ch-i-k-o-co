import React, { useEffect } from 'react';
import { RotateCcw, Trophy, Award, Users, AlertCircle } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface ResultModalProps {
  winner: 'blue' | 'red' | 'draw' | null;
  blueScore: number;
  redScore: number;
  onRestart: () => void;
}

export default function ResultModal({ winner, blueScore, redScore, onRestart }: ResultModalProps) {
  // Play triumphant victory chime on mounting the result panel
  useEffect(() => {
    audioManager.playWin();
  }, []);

  const isBlueWin = winner === 'blue';
  const isRedWin = winner === 'red';
  const isDraw = winner === 'draw';

  return (
    <div id="result-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-50/80 backdrop-blur-md animate-fade-in">
      <div 
        id="result-modal-container"
        className="w-full max-w-lg bg-white border-4 border-amber-400 rounded-3xl shadow-[0_12px_0_0_#f59e0b] p-6 md:p-8 text-center relative overflow-hidden flex flex-col items-center"
      >
        {/* Confetti decorations (CSS bubbles) */}
        <div className="absolute top-4 left-6 text-3xl animate-bounce">🎉</div>
        <div className="absolute top-10 right-8 text-3xl animate-bounce" style={{ animationDelay: '0.4s' }}>✨</div>
        <div className="absolute bottom-12 left-10 text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}>🌟</div>
        <div className="absolute bottom-16 right-12 text-3xl animate-bounce" style={{ animationDelay: '0.6s' }}>🎈</div>

        {/* Decorative Top Badge */}
        <div className="bg-amber-400 text-white font-black text-xs md:text-sm px-6 py-2 rounded-full uppercase tracking-wider mb-6 shadow-sm">
          Thi đấu chung cuộc
        </div>

        {/* Title & Icons */}
        {isDraw ? (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full border-4 border-slate-300 flex items-center justify-center mb-4 shadow-md">
              <Users className="w-10 h-10 text-slate-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-700 mb-2 tracking-tight drop-shadow-[0_2px_0_#e2e8f0]">
              🤝 BẮT TAY HÒA!
            </h1>
            <p className="text-slate-500 font-bold max-w-[280px] text-sm md:text-base">
              Một trận đấu kéo co vô cùng nghẹt thở, hai đội ngang tài ngang sức!
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center mb-4 shadow-md animate-shiver ${
              isBlueWin 
                ? 'bg-blue-50 border-blue-400 text-blue-500' 
                : 'bg-red-50 border-red-400 text-red-500'
            }`}>
              <Trophy className="w-12 h-12 fill-current" />
            </div>
            
            <h1 className={`text-3xl md:text-4xl font-black mb-2 tracking-tight drop-shadow-[0_2.5px_0_#ffffff] ${
              isBlueWin ? 'text-blue-600' : 'text-red-600'
            }`}>
              🏆 ĐỘI {isBlueWin ? 'XANH' : 'ĐỎ'} THẮNG!
            </h1>
            
            <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-4 border-2 ${
              isBlueWin 
                ? 'bg-blue-500 border-blue-600 text-white shadow-[0_3px_0_0_#1d4ed8]' 
                : 'bg-red-500 border-red-600 text-white shadow-[0_3px_0_0_#b91c1c]'
            }`}>
              CHAMPION
            </div>
          </div>
        )}

        {/* Score Board */}
        <div className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 my-6 shadow-inner">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Tỷ số điểm kéo co</h3>
          
          <div className="flex items-center justify-center gap-6">
            {/* Blue Final */}
            <div className="flex flex-col items-center">
              <span className="text-3xl">🔵</span>
              <span className="text-xs font-bold text-slate-500 mt-1">Đội Xanh</span>
              <span className="text-3xl font-black text-blue-600 mt-1">{blueScore}</span>
            </div>

            <div className="text-2xl font-black text-slate-300 italic">:</div>

            {/* Red Final */}
            <div className="flex flex-col items-center">
              <span className="text-3xl">🔴</span>
              <span className="text-xs font-bold text-slate-500 mt-1">Đội Đỏ</span>
              <span className="text-3xl font-black text-red-600 mt-1">{redScore}</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-restart"
          onClick={onRestart}
          className="w-full max-w-xs flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-lg rounded-2xl border-2 border-amber-600 shadow-[0_6px_0_0_#d97706] transition-all hover:translate-y-[2px] hover:shadow-[0_4px_0_0_#d97706] active:translate-y-[6px] active:shadow-none cursor-pointer"
        >
          <RotateCcw className="w-5 h-5 stroke-[3]" />
          <span>CHƠI LẠI NGAY</span>
        </button>
      </div>
    </div>
  );
}
