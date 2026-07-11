import React, { useState, useEffect, useRef } from 'react';
import { GameState, TeamState, Team, GamePhase } from './types';
import { questions } from './data';
import { audioManager } from './utils/audio';
import StartModal from './components/StartModal';
import Header from './components/Header';
import QuestionPanel from './components/QuestionPanel';
import TugOfWar from './components/TugOfWar';
import ResultModal from './components/ResultModal';

const INITIAL_TEAM_STATE = (): TeamState => ({
  score: 0,
  currentQuestionIndex: 0,
  freezeUntil: null,
  answerStatus: 'idle',
  selectedOptionIndex: null,
});

export default function App() {
  // Game control state
  const [gamePhase, setGamePhase] = useState<GamePhase>('start');
  const [timeLeft, setTimeLeft] = useState<number>(120);
  const [pullOffset, setPullOffset] = useState<number>(0);
  const [lastPuller, setLastPuller] = useState<'blue' | 'red' | null>(null);
  const [winner, setWinner] = useState<'blue' | 'red' | 'draw' | null>(null);

  // Audio & Fullscreen states
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Teams independent state
  const [blueState, setBlueState] = useState<TeamState>(INITIAL_TEAM_STATE());
  const [redState, setRedState] = useState<TeamState>(INITIAL_TEAM_STATE());

  // Precise freeze remaining timers (in seconds, for UI countdowns)
  const [blueFreezeTime, setBlueFreezeTime] = useState<number>(0);
  const [redFreezeTime, setRedFreezeTime] = useState<number>(0);

  // Main countdown timer interval reference
  const timerIntervalRef = useRef<any>(null);
  // Precise freeze checker interval reference (runs every 100ms)
  const freezeIntervalRef = useRef<any>(null);

  // Fullscreen support handlers
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => {
          console.warn(`Error enabling fullscreen: ${err.message}`);
        });
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((err) => {
          console.warn(`Error exiting fullscreen: ${err.message}`);
        });
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Sync mute state with Audio manager
  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioManager.setMute(nextMuted);
  };

  // Start the Game
  const handleStartGame = () => {
    // Reset all parameters
    setGamePhase('playing');
    setTimeLeft(120);
    setPullOffset(0);
    setLastPuller(null);
    setWinner(null);
    setBlueState(INITIAL_TEAM_STATE());
    setRedState(INITIAL_TEAM_STATE());
    setBlueFreezeTime(0);
    setRedFreezeTime(0);

    // Initialise and boot synthesized BGM
    audioManager.setMute(isMuted);
    audioManager.startBgm();
  };

  // Quit / Reset to main menu
  const handleQuitGame = () => {
    audioManager.stopBgm();
    setGamePhase('start');
  };

  // End game handler
  const handleEndGame = (finalWinner: 'blue' | 'red' | 'draw') => {
    audioManager.stopBgm();
    setWinner(finalWinner);
    setGamePhase('ended');
  };

  // Active game timer (1-second tick)
  useEffect(() => {
    if (gamePhase === 'playing') {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            // Time's up! Calculate winner based on points scored
            let gameWinner: 'blue' | 'red' | 'draw' = 'draw';
            if (blueState.score > redState.score) {
              gameWinner = 'blue';
            } else if (redState.score > blueState.score) {
              gameWinner = 'red';
            }
            handleEndGame(gameWinner);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [gamePhase, blueState.score, redState.score]);

  // Precise sub-second freeze countdown & unfreeze handler (100ms interval)
  useEffect(() => {
    if (gamePhase === 'playing') {
      freezeIntervalRef.current = setInterval(() => {
        const now = Date.now();

        // 1. Check Blue team freeze status
        if (blueState.freezeUntil) {
          const remBlue = Math.max(0, blueState.freezeUntil - now);
          setBlueFreezeTime(Math.ceil(remBlue / 1000));
          if (remBlue <= 0) {
            // Unfreeze Blue Team, reset status, shift to next question
            setBlueState((prev) => ({
              ...prev,
              freezeUntil: null,
              answerStatus: 'idle',
              selectedOptionIndex: null,
              currentQuestionIndex: (prev.currentQuestionIndex + 1) % questions.length,
            }));
            setBlueFreezeTime(0);
          }
        }

        // 2. Check Red team freeze status
        if (redState.freezeUntil) {
          const remRed = Math.max(0, redState.freezeUntil - now);
          setRedFreezeTime(Math.ceil(remRed / 1000));
          if (remRed <= 0) {
            // Unfreeze Red Team, reset status, shift to next question
            setRedState((prev) => ({
              ...prev,
              freezeUntil: null,
              answerStatus: 'idle',
              selectedOptionIndex: null,
              currentQuestionIndex: (prev.currentQuestionIndex + 1) % questions.length,
            }));
            setRedFreezeTime(0);
          }
        }
      }, 100);
    }

    return () => {
      if (freezeIntervalRef.current) clearInterval(freezeIntervalRef.current);
    };
  }, [gamePhase, blueState.freezeUntil, redState.freezeUntil]);

  // Evaluate Question Answer Selection
  const handleAnswerQuestion = (team: Team, optionIndex: number) => {
    const isBlue = team === 'blue';
    const state = isBlue ? blueState : redState;
    const currentQ = questions[state.currentQuestionIndex];

    if (state.freezeUntil || state.answerStatus !== 'idle') return;

    const isCorrect = optionIndex === currentQ.correctAnswer;

    if (isCorrect) {
      // 1. Update team status to correct
      const updateTeam = isBlue ? setBlueState : setRedState;
      updateTeam((prev) => ({
        ...prev,
        answerStatus: 'correct',
        selectedOptionIndex: optionIndex,
      }));

      // Play synthesized sounds
      audioManager.playCorrect();
      audioManager.playPull();

      // 2. Shift the shared tug-of-war rope offset
      setLastPuller(team);
      setPullOffset((prevOffset) => {
        // Blue correct pulls towards left (-), Red correct pulls towards right (+)
        const nextOffset = prevOffset + (isBlue ? -1 : 1);

        // Check if rope reaches score threshold (-3 or +3)
        if (nextOffset === -3) {
          // Blue scores a point!
          setBlueState((prev) => {
            const nextScore = prev.score + 1;
            // Immediate victory check
            if (nextScore >= 3) {
              setTimeout(() => handleEndGame('blue'), 800);
            }
            return { ...prev, score: nextScore };
          });
          // Reset rope
          return 0;
        } else if (nextOffset === 3) {
          // Red scores a point!
          setRedState((prev) => {
            const nextScore = prev.score + 1;
            // Immediate victory check
            if (nextScore >= 3) {
              setTimeout(() => handleEndGame('red'), 800);
            }
            return { ...prev, score: nextScore };
          });
          // Reset rope
          return 0;
        }

        return nextOffset;
      });

      // 3. Briefly display correct feedback before advancing to next question
      setTimeout(() => {
        updateTeam((prev) => {
          // Only advance if team isn't already celebrating game over
          if (prev.score >= 3) return prev;
          return {
            ...prev,
            answerStatus: 'idle',
            selectedOptionIndex: null,
            currentQuestionIndex: (prev.currentQuestionIndex + 1) % questions.length,
          };
        });
      }, 1200);

    } else {
      // Answer is incorrect
      const updateTeam = isBlue ? setBlueState : setRedState;
      updateTeam((prev) => ({
        ...prev,
        answerStatus: 'incorrect',
        selectedOptionIndex: optionIndex,
        freezeUntil: Date.now() + 3000, // Freeze team for exactly 3000ms
      }));

      audioManager.playIncorrect();
    }
  };

  return (
    <div id="game-app-root" className="w-full min-h-screen bg-slate-50 flex flex-col font-sans select-none antialiased text-slate-800">
      
      {/* 1. Header (When active) */}
      {gamePhase !== 'start' && (
        <Header
          blueScore={blueState.score}
          redScore={redState.score}
          timeLeft={timeLeft}
          isMuted={isMuted}
          isFullscreen={isFullscreen}
          onToggleMute={handleToggleMute}
          onToggleFullscreen={handleToggleFullscreen}
          onQuit={handleQuitGame}
        />
      )}

      {/* 2. Primary Playing Arena layout */}
      {gamePhase === 'playing' && (
        <main id="primary-game-canvas" className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 flex flex-col justify-start">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch w-full">
            
            {/* Left: Blue Team Panel (Order: 2 on tablet, 1 on desktop) */}
            <div className="col-span-1 md:col-span-1 lg:col-span-1 order-2 lg:order-1 flex justify-center">
              <QuestionPanel
                team="blue"
                question={questions[blueState.currentQuestionIndex]}
                questionIndex={blueState.currentQuestionIndex}
                totalQuestions={questions.length}
                onAnswer={(idx) => handleAnswerQuestion('blue', idx)}
                isFrozen={!!blueState.freezeUntil}
                freezeTimeRemaining={blueFreezeTime}
                selectedOption={blueState.selectedOptionIndex}
                answerStatus={blueState.answerStatus}
              />
            </div>

            {/* Center: Tug Of War Interactive Scene (Order: 1 on tablet, 2 on desktop) */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1 order-1 lg:order-2 flex flex-col justify-stretch">
              <TugOfWar 
                pullOffset={pullOffset} 
                lastPuller={lastPuller}
              />
            </div>

            {/* Right: Red Team Panel (Order: 3 on both) */}
            <div className="col-span-1 md:col-span-1 lg:col-span-1 order-3 lg:order-3 flex justify-center">
              <QuestionPanel
                team="red"
                question={questions[redState.currentQuestionIndex]}
                questionIndex={redState.currentQuestionIndex}
                totalQuestions={questions.length}
                onAnswer={(idx) => handleAnswerQuestion('red', idx)}
                isFrozen={!!redState.freezeUntil}
                freezeTimeRemaining={redFreezeTime}
                selectedOption={redState.selectedOptionIndex}
                answerStatus={redState.answerStatus}
              />
            </div>

          </div>
        </main>
      )}

      {/* 3. Modal Layer - Introductory Start Screen */}
      {gamePhase === 'start' && (
        <StartModal
          onStart={handleStartGame}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />
      )}

      {/* 4. Modal Layer - Victory / Tally Screen */}
      {gamePhase === 'ended' && (
        <ResultModal
          winner={winner}
          blueScore={blueState.score}
          redScore={redState.score}
          onRestart={handleStartGame}
        />
      )}
    </div>
  );
}
