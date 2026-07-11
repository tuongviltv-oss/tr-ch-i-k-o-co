import React, { useState, useEffect } from 'react';
import { Question, Team } from '../types';
import { Snowflake, Check, X, ShieldAlert } from 'lucide-react';

interface QuestionPanelProps {
  team: Team;
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (index: number) => void;
  isFrozen: boolean;
  freezeTimeRemaining: number; // in seconds
  selectedOption: number | null;
  answerStatus: 'idle' | 'correct' | 'incorrect';
}

function QuestionIllustration({ id }: { id: string }) {
  if (!id) return null;

  switch (id) {
    case 'khung_sat':
      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 160 120" className="w-40 md:w-48 h-auto">
            {/* Draw back edges first */}
            {/* Back face horizontals (Red) */}
            <line x1="50" y1="25" x2="130" y2="25" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="50" y1="85" x2="130" y2="85" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            {/* Back vertical (Blue) */}
            <line x1="50" y1="25" x2="50" y2="85" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
            <line x1="130" y1="25" x2="130" y2="85" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />

            {/* Depth connections (Red) */}
            <line x1="20" y1="45" x2="50" y2="25" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="100" y1="45" x2="130" y2="25" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="105" x2="50" y2="85" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="100" y1="105" x2="130" y2="85" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

            {/* Front face horizontals (Red) */}
            <line x1="20" y1="45" x2="100" y2="45" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="105" x2="100" y2="105" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            {/* Front face verticals (Blue) */}
            <line x1="20" y1="45" x2="20" y2="105" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
            <line x1="100" y1="45" x2="100" y2="105" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />

            {/* Custom annotations */}
            <text x="15" y="15" fill="#3b82f6" fontSize="7" fontWeight="bold">Đứng: Xanh 🔵</text>
            <text x="100" y="15" fill="#ef4444" fontSize="7" fontWeight="bold">Ngang: Đỏ 🔴</text>
          </svg>
        </div>
      );

    case 'tam_go_mat_truoc':
      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 160 120" className="w-40 md:w-48 h-auto">
            {/* Draw wireframe backdrop */}
            <line x1="50" y1="25" x2="130" y2="25" stroke="#fda4af" strokeWidth="1.5" strokeDasharray="2 2" />
            <line x1="50" y1="85" x2="130" y2="85" stroke="#fda4af" strokeWidth="1.5" strokeDasharray="2 2" />
            <line x1="50" y1="25" x2="50" y2="85" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="2 2" />
            <line x1="130" y1="25" x2="130" y2="85" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="2 2" />
            
            <line x1="20" y1="45" x2="50" y2="25" stroke="#fda4af" strokeWidth="1.5" />
            <line x1="100" y1="45" x2="130" y2="25" stroke="#fda4af" strokeWidth="1.5" />
            <line x1="20" y1="105" x2="50" y2="85" stroke="#fda4af" strokeWidth="1.5" />
            <line x1="100" y1="105" x2="130" y2="85" stroke="#fda4af" strokeWidth="1.5" />

            {/* Front Rect frame */}
            <line x1="20" y1="45" x2="100" y2="45" stroke="#ef4444" strokeWidth="2" />
            <line x1="20" y1="105" x2="100" y2="105" stroke="#ef4444" strokeWidth="2" />
            <line x1="20" y1="45" x2="20" y2="105" stroke="#3b82f6" strokeWidth="2" />
            <line x1="100" y1="45" x2="100" y2="105" stroke="#3b82f6" strokeWidth="2" />

            {/* Front wooden panel being fitted */}
            <g opacity="0.9">
              <rect x="23" y="48" width="74" height="54" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" rx="3" opacity="0.65" />
              {/* Wooden planks texture lines */}
              <line x1="45" y1="48" x2="45" y2="102" stroke="#d97706" strokeWidth="1" opacity="0.5" />
              <line x1="70" y1="48" x2="70" y2="102" stroke="#d97706" strokeWidth="1" opacity="0.5" />
            </g>

            {/* Fitting arrow */}
            <path d="M 60,10 L 60,35" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-tip)" fill="none" className="animate-bounce" />
            <defs>
              <marker id="arrow-tip" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
              </marker>
            </defs>

            <text x="72" y="20" fill="#b45309" fontSize="8" fontWeight="bold">Tấm gỗ mặt trước 🟫</text>
          </svg>
        </div>
      );

    case 'bong_hoa_lap_phuong':
      const drawFlowers = (cx: number, cy: number) => (
        <g key={`${cx}-${cy}`} className="animate-pulse">
          {/* 3 tiny flowers clustered together */}
          <circle cx={cx - 3} cy={cy - 3} r="3" fill="#f43f5e" />
          <circle cx={cx - 5} cy={cy - 5} r="1" fill="#fef08a" />
          
          <circle cx={cx + 3} cy={cy - 3} r="3" fill="#ec4899" />
          <circle cx={cx + 5} cy={cy - 5} r="1" fill="#fef08a" />
          
          <circle cx={cx} cy={cy + 3} r="3.5" fill="#f43f5e" />
          <circle cx={cx} cy={cy + 3} r="1.2" fill="#fef08a" />
        </g>
      );

      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 160 120" className="w-40 md:w-48 h-auto">
            {/* Wooden cube with vertices */}
            <polygon points="50,25 110,25 130,45 70,45" fill="#fed7aa" stroke="#c2410c" strokeWidth="1.5" />
            <polygon points="70,45 130,45 130,105 70,105" fill="#fdba74" stroke="#c2410c" strokeWidth="1.5" />
            <polygon points="50,25 70,45 70,105 50,85" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />

            {/* Back dashed lines for hidden edges */}
            <line x1="50" y1="85" x2="110" y2="85" stroke="#c2410c" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1="110" y1="25" x2="110" y2="85" stroke="#c2410c" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1="130" y1="105" x2="110" y2="85" stroke="#c2410c" strokeWidth="1.2" strokeDasharray="2 2" />

            {/* 3 flowers near all 8 vertices */}
            {drawFlowers(50, 25)}
            {drawFlowers(110, 25)}
            {drawFlowers(130, 45)}
            {drawFlowers(70, 45)}
            {drawFlowers(50, 85)}
            {drawFlowers(70, 105)}
            {drawFlowers(130, 105)}
            {drawFlowers(110, 85)}

            <text x="10" y="15" fill="#be123c" fontSize="7" fontWeight="bold">8 đỉnh x 3 bông hoa 🌸</text>
          </svg>
        </div>
      );

    case 'dinh_canh_mat':
      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 200 100" className="w-full max-w-[240px] h-auto">
            {/* Cube (Left) */}
            <g transform="translate(10, 5)">
              <polygon points="20,15 55,15 65,30 30,30" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1" />
              <polygon points="30,30 65,30 65,65 30,65" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1" />
              <polygon points="20,15 30,30 30,65 20,50" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1" />
              <text x="42" y="78" fill="#1e3a8a" fontSize="6.5" fontWeight="extrabold" textAnchor="middle">Khối lập phương</text>
              
              {/* Vertex pointer */}
              <circle cx="30" cy="30" r="2.5" fill="#ef4444" />
              <line x1="30" y1="30" x2="45" y2="45" stroke="#ef4444" strokeWidth="0.8" />
              <text x="48" y="48" fill="#ef4444" fontSize="6.5" fontWeight="bold">Đỉnh</text>

              {/* Edge highlight */}
              <line x1="30" y1="65" x2="65" y2="65" stroke="#10b981" strokeWidth="2.5" />
              <line x1="47" y1="65" x2="47" y2="58" stroke="#10b981" strokeWidth="0.8" />
              <text x="47" y="55" fill="#10b981" fontSize="6.5" fontWeight="bold" textAnchor="middle">Cạnh</text>
            </g>

            {/* Rectangular Prism (Right) */}
            <g transform="translate(100, 5)">
              <polygon points="15,20 65,20 75,30 25,30" fill="#fecaca" stroke="#b91c1c" strokeWidth="1" />
              <polygon points="25,30 75,30 75,60 25,60" fill="#fca5a5" stroke="#b91c1c" strokeWidth="1" />
              <polygon points="15,20 25,30 25,60 15,50" fill="#f87171" stroke="#b91c1c" strokeWidth="1" />
              <text x="45" y="78" fill="#7f1d1d" fontSize="6.5" fontWeight="extrabold" textAnchor="middle">Khối hộp chữ nhật</text>

              {/* Face pointer */}
              <circle cx="50" cy="45" r="2" fill="#7c3aed" />
              <line x1="50" y1="45" x2="40" y2="45" stroke="#7c3aed" strokeWidth="0.8" />
              <text x="36" y="47" fill="#7c3aed" fontSize="6.5" fontWeight="bold" textAnchor="end">Mặt</text>
            </g>
          </svg>
        </div>
      );

    case 'cac_mat_hop':
      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 160 110" className="w-40 md:w-48 h-auto">
            <g transform="translate(15, 5)">
              {/* Back Face */}
              <rect x="50" y="5" width="40" height="20" fill="#fecaca" stroke="#dc2626" strokeWidth="1" rx="1" />
              <text x="70" y="17" fill="#991b1b" fontSize="6" textAnchor="middle">Mặt 1</text>

              {/* Left Face */}
              <rect x="15" y="28" width="30" height="30" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" rx="1" />
              <text x="30" y="45" fill="#c2410c" fontSize="6" textAnchor="middle">Mặt 2</text>

              {/* Bottom Face */}
              <rect x="50" y="28" width="40" height="30" fill="#d9f99d" stroke="#65a30d" strokeWidth="1.2" rx="1" />
              <text x="70" y="45" fill="#4d7c0f" fontSize="7.5" fontWeight="extrabold" textAnchor="middle">CHỮ NHẬT</text>

              {/* Right Face */}
              <rect x="95" y="28" width="30" height="30" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" rx="1" />
              <text x="110" y="45" fill="#c2410c" fontSize="6" textAnchor="middle">Mặt 3</text>

              {/* Top Face */}
              <rect x="50" y="61" width="40" height="20" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1" rx="1" />
              <text x="70" y="73" fill="#1e40af" fontSize="6" textAnchor="middle">Mặt 4</text>

              {/* Front Face */}
              <rect x="50" y="84" width="40" height="15" fill="#e2e8f0" stroke="#475569" strokeWidth="1" rx="1" />
              <text x="70" y="94" fill="#334155" fontSize="6" textAnchor="middle">Mặt 5 & 6</text>
            </g>
          </svg>
        </div>
      );

    case 'lap_phuong_vs_hop_chu_nhat':
      return (
        <div className="w-full flex justify-center my-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 shadow-inner">
          <svg viewBox="0 0 180 100" className="w-48 h-auto">
            {/* Cube */}
            <g transform="translate(10, 5)">
              <polygon points="15,10 50,10 60,20 25,20" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" />
              <polygon points="25,20 60,20 60,55 25,55" fill="#bbf7d0" stroke="#15803d" strokeWidth="1.5" />
              <polygon points="15,10 25,20 25,55 15,45" fill="#86efac" stroke="#16a34a" strokeWidth="1" />
              <text x="38" y="70" fill="#14532d" fontSize="7" fontWeight="black" textAnchor="middle">Lập Phương</text>
              <text x="38" y="80" fill="#166534" fontSize="6" textAnchor="middle">6 mặt vuông bằng nhau</text>
            </g>

            {/* Rectangular prism */}
            <g transform="translate(100, 5)">
              <polygon points="10,15 60,15 70,25 20,25" fill="#fee2e2" stroke="#dc2626" strokeWidth="1" />
              <polygon points="20,25 70,25 70,55 20,55" fill="#fecaca" stroke="#b91c1c" strokeWidth="1" />
              <polygon points="10,15 20,25 20,55 10,45" fill="#fca5a5" stroke="#dc2626" strokeWidth="1" />
              <text x="45" y="70" fill="#7f1d1d" fontSize="7" fontWeight="black" textAnchor="middle">Hộp Chữ Nhật</text>
              <text x="45" y="80" fill="#991b1b" fontSize="6" textAnchor="middle">Mặt có thể khác nhau</text>
            </g>
          </svg>
        </div>
      );

    default:
      return null;
  }
}

export default function QuestionPanel({
  team,
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
  isFrozen,
  freezeTimeRemaining,
  selectedOption,
  answerStatus
}: QuestionPanelProps) {
  const isBlue = team === 'blue';
  
  // Shake state when answering incorrectly
  const [shouldShake, setShouldShake] = useState(false);

  useEffect(() => {
    if (answerStatus === 'incorrect') {
      setShouldShake(true);
      const timer = setTimeout(() => setShouldShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [answerStatus]);

  // Determine button styles based on team and answer state
  const getOptionStyle = (idx: number) => {
    const isSelected = selectedOption === idx;
    const isCorrect = idx === question.correctAnswer;

    if (answerStatus !== 'idle') {
      // If answered, show color hints immediately
      if (isCorrect) {
        return 'bg-emerald-500 border-emerald-600 text-white shadow-[0_4px_0_0_#047857] scale-102';
      }
      if (isSelected && answerStatus === 'incorrect') {
        return 'bg-red-500 border-red-600 text-white shadow-[0_4px_0_0_#b91c1c] animate-bounce';
      }
      // Non-selected wrong buttons are dimmed
      return 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 pointer-events-none cursor-not-allowed';
    }

    // Default resting styles (interactive)
    if (isBlue) {
      return 'bg-white hover:bg-blue-50 border-blue-200 text-slate-800 shadow-[0_4px_0_0_#93c5fd] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#93c5fd] active:translate-y-[4px] active:shadow-none';
    } else {
      return 'bg-white hover:bg-red-50 border-red-200 text-slate-800 shadow-[0_4px_0_0_#fca5a5] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#fca5a5] active:translate-y-[4px] active:shadow-none';
    }
  };

  const badgeColor = isBlue ? 'bg-blue-500 text-white border-blue-600 shadow-[0_3px_0_0_#1d4ed8]' : 'bg-red-500 text-white border-red-600 shadow-[0_3px_0_0_#b91c1c]';
  const containerBorder = isBlue ? 'border-blue-400 shadow-[0_8px_0_0_#3b82f6]' : 'border-red-400 shadow-[0_8px_0_0_#ef4444]';
  const panelBg = isBlue ? 'bg-blue-50/50' : 'bg-red-50/50';

  return (
    <div 
      id={`question-panel-${team}`}
      className={`w-full max-w-md p-5 border-4 rounded-3xl ${containerBorder} ${panelBg} relative overflow-hidden flex flex-col h-full min-h-[460px] md:min-h-[500px] transition-all duration-300 ${
        shouldShake ? 'animate-shake' : ''
      }`}
    >
      {/* Team Header & Progress */}
      <div className="flex items-center justify-between mb-4 border-b-2 border-dashed border-slate-200 pb-3">
        <div className={`px-4 py-1.5 rounded-full border-2 font-black text-sm uppercase tracking-wider ${badgeColor}`}>
          {isBlue ? '🔵 Đội Xanh' : '🔴 Đội Đỏ'}
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase block leading-none">Tiến trình</span>
          <span className="text-sm font-extrabold text-slate-700">
            Câu {questionIndex + 1}/{totalQuestions}
          </span>
        </div>
      </div>

      {/* Progress Dots Bar */}
      <div className="flex gap-1.5 mb-4 justify-start">
        {Array.from({ length: totalQuestions }).map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full flex-1 transition-all duration-300 ${
              i < questionIndex
                ? isBlue ? 'bg-blue-500' : 'bg-red-500'
                : i === questionIndex
                ? isBlue ? 'bg-blue-300 animate-pulse' : 'bg-red-300 animate-pulse'
                : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Question Card */}
      <div className="flex-1 bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-inner mb-4 flex flex-col justify-between min-h-[160px]">
        <p className="text-sm md:text-base font-bold text-slate-800 text-center leading-relaxed px-1">
          {question.question}
        </p>

        {/* Dynamic Image Illustration from the Book */}
        {question.illustrationId && (
          <QuestionIllustration id={question.illustrationId} />
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 gap-3 mt-auto">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            disabled={isFrozen || answerStatus !== 'idle'}
            onClick={() => onAnswer(idx)}
            className={`w-full py-3 px-4 font-bold text-xs md:text-sm border-2 rounded-xl text-left flex items-center justify-between transition-all duration-150 cursor-pointer ${getOptionStyle(idx)}`}
          >
            <span className="flex-1 pr-2">{option}</span>
            {/* Status Icons */}
            {answerStatus !== 'idle' && (
              <span className="shrink-0 ml-1">
                {idx === question.correctAnswer && (
                  <Check className="w-5 h-5 text-white stroke-[3]" />
                )}
                {selectedOption === idx && answerStatus === 'incorrect' && (
                  <X className="w-5 h-5 text-white stroke-[3]" />
                )}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ICE FREEZE OVERLAY */}
      {isFrozen && (
        <div 
          id={`freeze-overlay-${team}`}
          className="absolute inset-0 bg-sky-200/95 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-20 animate-fade-in"
        >
          {/* Shivering container */}
          <div className="animate-shiver flex flex-col items-center">
            {/* Pulsing Ice block */}
            <div className="relative w-20 h-20 bg-cyan-100 rounded-2xl border-4 border-cyan-400 flex items-center justify-center shadow-lg animate-pulse mb-4">
              <Snowflake className="w-12 h-12 text-cyan-500 animate-spin" style={{ animationDuration: '6s' }} />
              <div className="absolute top-1 right-2 text-xs font-black text-cyan-600">3s</div>
            </div>
            
            <h3 className="text-2xl font-black text-cyan-700 tracking-tight drop-shadow-[0_1.5px_0_#ffffff]">
              ĐÃ BỊ ĐÓNG BĂNG!
            </h3>
            <p className="text-xs font-bold text-cyan-600 mt-1 max-w-[200px]">
              Trả lời sai rồi! Đang rã đông để thi đấu tiếp...
            </p>

            {/* Large Count Down */}
            <div className="mt-4 font-mono text-5xl font-black text-cyan-700 animate-scale-up">
              {freezeTimeRemaining}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
