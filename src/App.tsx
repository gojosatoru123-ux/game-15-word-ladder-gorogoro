/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Trophy, RotateCcw, HelpCircle, ChevronRight, Sparkles, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { WordLadder } from "@/components/WordLadder";
import { WordInput } from "@/components/WordInput";
import { DefinitionDialog } from "@/components/DefinitionDialog";
import { LevelSelector } from "@/components/LevelSelector";
import { SolutionDialog } from "@/components/SolutionDialog";

import { LEVELS, getLevel, getNextLevel } from "@/lib/levels";
import { validateWord, isOneLetterDifferent, getDefinition } from "@/lib/dictionary";
import { WordDefinition, Level } from "@/types";
import { useGameSounds } from "@/hooks/useGameSounds";

export default function App() {
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [history, setHistory] = useState<string[]>([]);
  const [isWin, setIsWin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHintLoading, setIsHintLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedLevels, setCompletedLevels] = useState<Record<number, number>>({});
  
  const [activeDefinition, setActiveDefinition] = useState<WordDefinition | null>(null);
  const [isDefOpen, setIsDefOpen] = useState(false);
  const [isDefLoading, setIsDefLoading] = useState(false);
  const [isDaily, setIsDaily] = useState(false);
  
  const [solutionPath, setSolutionPath] = useState<string[] | null>(null);
  const [isSolutionLoading, setIsSolutionLoading] = useState(false);
  const [isSolutionOpen, setIsSolutionOpen] = useState(false);

  const { playSuccess, playError, playWin, playClick, playReset, isMuted, toggleMute } = useGameSounds();

  const level = getLevel(currentLevelId) || LEVELS[0];

  const getHint = () => {
    if (isHintLoading || isWin) return;
    setIsHintLoading(true);
    setError(null);

    // Simulate a small delay for better UX
    playClick();
    setTimeout(() => {
      const lastWord = history[history.length - 1];
      if (!lastWord) {
        setError("Start playing to get hints!");
        setIsHintLoading(false);
        return;
      }

      const solution = level.solution;
      const currentIndex = solution.indexOf(lastWord.toUpperCase());
      
      if (currentIndex !== -1 && currentIndex < solution.length - 1) {
        const nextWord = solution[currentIndex + 1];
        setError(`Hint: Try "${nextWord}"`);
      } else {
        // If user is off-path, try to find a word in solution that is one letter away
        const nextPossible = solution.find(word => isOneLetterDifferent(lastWord.toUpperCase(), word));
        if (nextPossible) {
          setError(`Hint: Try "${nextPossible}"`);
        } else {
          setError("Try going back to a previous word!");
        }
      }
      setIsHintLoading(false);
    }, 400);
  };

  const showSolution = () => {
    setIsSolutionOpen(true);
    setIsSolutionLoading(true);
    playClick();
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      setSolutionPath(level.solution);
      setIsSolutionLoading(false);
    }, 600);
  };

  useEffect(() => {
    // Check if it's a daily challenge
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "daily") {
      const today = new Date().toISOString().split("T")[0];
      // Simple hash to pick a level
      const hash = today.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const dailyLevel = LEVELS[hash % LEVELS.length];
      setCurrentLevelId(dailyLevel.id);
      setIsDaily(true);
    }
  }, []);

  useEffect(() => {
    // Reset game when level changes
    setHistory([level.startWord]);
    setIsWin(false);
    setError(null);
  }, [currentLevelId, level.startWord]);

  const handleWordSubmit = async (newWord: string) => {
    setError(null);
    const lastWord = history[history.length - 1];
    if (!lastWord) {
      setError("Game not initialized correctly");
      playError();
      return;
    }

    if (newWord === lastWord) {
      setError("Word is the same as previous");
      playError();
      return;
    }

    if (!isOneLetterDifferent(lastWord, newWord)) {
      setError("Change exactly one letter");
      playError();
      return;
    }

    setIsLoading(true);
    try {
      const isValid = await validateWord(newWord);
      if (!isValid) {
        setError("Not a valid dictionary word");
        playError();
        return;
      }

      const newHistory = [...history, newWord];
      setHistory(newHistory);

      if (newWord.toUpperCase() === level.targetWord.toUpperCase()) {
        handleWin();
      } else {
        playSuccess();
      }
    } catch (err) {
      console.error("Submit error:", err);
      setError("Error validating word");
      playError();
    } finally {
      setIsLoading(false);
    }
  };

  const calculateStars = () => {
    const steps = history.length - 1;
    if (steps <= level.optimalSteps) return 3;
    if (steps <= level.optimalSteps + 2) return 2;
    return 1;
  };

  const handleWin = () => {
    setIsWin(true);
    playWin();
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FFD700", "#FFA500", "#FF4500"]
    });
    
    const stars = calculateStars();
    const currentBest = completedLevels[currentLevelId] || 0;
    if (stars > currentBest) {
      setCompletedLevels({
        ...completedLevels,
        [currentLevelId]: stars
      });
    }
  };

  const handleWordClick = async (word: string) => {
    if (isDefLoading) return;
    playClick();
    setIsDefLoading(true);
    try {
      const def = await getDefinition(word);
      if (def) {
        setActiveDefinition(def);
        setIsDefOpen(true);
      } else {
        setError(`No definition found for "${word}"`);
        playError();
      }
    } finally {
      setIsDefLoading(false);
    }
  };

  const resetLevel = () => {
    setHistory([level.startWord]);
    setIsWin(false);
    setError(null);
    playReset();
  };

  const nextLevel = () => {
    const next = getNextLevel(currentLevelId);
    if (next) {
      setCurrentLevelId(next.id);
      playClick();
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex items-center justify-center p-0 sm:p-4 bg-[#F0F4FF]">
      <div 
        id="game-canvas" 
        className="w-full lg:max-w-[1024px] h-[100svh] lg:h-[768px] bg-[#FDF9FF] sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col lg:grid lg:grid-cols-[1fr_340px] lg:grid-rows-[100px_1fr_100px] p-3 sm:p-5 gap-3 sm:gap-5 relative"
      >
        {/* Header */}
        <header className="lg:col-span-2 flex flex-col sm:flex-row justify-between items-center bg-white rounded-2xl px-4 sm:px-8 py-3 sm:py-0 shadow-[0_8px_0_rgba(0,0,0,0.05)] border-3 border-[#EEE] gap-3 sm:gap-0">
          <div className="flex items-center justify-between w-full sm:w-auto gap-3 sm:gap-5">
            <div className="bg-[#FF6B6B] text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-extrabold uppercase text-xs sm:text-sm tracking-wider shadow-[0_4px_0_#D64545]">
              Level {level.id}
            </div>
            <div className="text-center hidden sm:block">
              <div className="text-[10px] sm:text-[12px] uppercase text-[#AAA] font-bold">Difficulty</div>
              <div className="text-sm sm:text-base font-extrabold text-[#4ECDC4]">● {level.difficulty}</div>
            </div>
            
            <div className="flex items-center gap-2 sm:hidden">
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full text-[#AAA] w-8 h-8"
                onClick={toggleMute}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </Button>
              <LevelSelector 
                currentLevelId={currentLevelId} 
                onSelectLevel={(id) => {
                  setCurrentLevelId(id);
                  setIsDaily(false);
                  playClick();
                  window.history.replaceState({}, "", window.location.pathname);
                }}
                completedLevels={completedLevels}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-8">
            <div className="hidden sm:flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full text-[#AAA] hover:text-[#2F2E41] hover:bg-[#F0F4FF]"
                onClick={toggleMute}
              >
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </Button>
            </div>

            <div className="flex gap-4 sm:gap-8 flex-1 justify-around sm:justify-start">
              <div className="text-center">
                <div className="text-[10px] sm:text-[12px] uppercase text-[#AAA] font-bold">Moves</div>
                <div className="text-lg sm:text-2xl font-extrabold text-[#2F2E41]">{history.length - 1} <span className="text-sm text-[#AAA]">/ {level.optimalSteps}</span></div>
              </div>
              <div className="text-center">
                <div className="text-[10px] sm:text-[12px] uppercase text-[#AAA] font-bold">Score</div>
                <div className="text-lg sm:text-2xl font-extrabold text-[#2F2E41]">
                  {Object.values(completedLevels).reduce((sum: number, stars: number) => sum + (stars * 100), 0).toLocaleString()}
                </div>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center gap-2">
              <LevelSelector 
                currentLevelId={currentLevelId} 
                onSelectLevel={(id) => {
                  setCurrentLevelId(id);
                  setIsDaily(false);
                  playClick();
                  window.history.replaceState({}, "", window.location.pathname);
                }}
                completedLevels={completedLevels}
              />
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full w-10 h-10 border-2" 
                onClick={getHint}
                disabled={isHintLoading || isWin}
              >
                <HelpCircle className={cn("w-5 h-5", isHintLoading && "animate-spin")} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-2" onClick={resetLevel}>
                <RotateCcw className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Mobile Target Word Display */}
        <div className="lg:hidden bg-[#2F2E41] text-white p-4 rounded-2xl flex justify-between items-center shadow-lg">
          <div>
            <div className="text-[10px] uppercase opacity-70">Target Word</div>
            <div className="text-2xl font-black tracking-[2px] text-[#FFE66D]">{level.targetWord}</div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full w-10 h-10 border-2 bg-white/10 border-white/20 text-white" 
              onClick={getHint}
              disabled={isHintLoading || isWin}
            >
              <HelpCircle className={cn("w-5 h-5", isHintLoading && "animate-spin")} />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-2 bg-white/10 border-white/20 text-white" onClick={resetLevel}>
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Main Ladder Area */}
        <main className="vibrant-card flex-1 flex flex-col items-center p-4 sm:p-10 overflow-y-auto relative min-h-0">
          <WordLadder 
            history={history} 
            targetWord={level.targetWord}
            onWordClick={handleWordClick}
          />
          <div className="h-24 sm:h-32 shrink-0" /> {/* Spacer for floating input */}
        </main>

        {!isWin && (
          <div className="fixed sm:absolute bottom-4 sm:bottom-[140px] left-4 sm:left-[20px] right-4 sm:right-[360px] z-[60] flex justify-center pointer-events-none">
            <div className="w-full max-w-md pointer-events-auto bg-white/80 backdrop-blur-md p-2 rounded-3xl shadow-2xl border-2 border-white/50">
              <WordInput 
                key={history.length}
                currentWord={history[history.length - 1]}
                targetLength={level.startWord.length}
                onSubmit={handleWordSubmit}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        )}

        {/* Sidebar - Desktop Only */}
        <aside className="hidden lg:flex flex-col gap-5">
          <div className="bg-[#2F2E41] text-white p-8 rounded-2xl text-center shadow-xl">
            <div className="text-sm uppercase opacity-70 mb-2">Target Word</div>
            <div className="text-5xl font-black tracking-[4px] text-[#FFE66D]">{level.targetWord}</div>
          </div>

          <div className="flex-1 bg-[#F0F4FF] rounded-2xl p-6 border-2 border-dashed border-[#CCD6FF] overflow-y-auto">
            <div className="text-[14px] font-extrabold text-[#6274B3] mb-3 flex items-center gap-2">
              <span>📖 DICTIONARY</span>
              <span className="bg-[#FFE66D] text-[#856404] px-3 py-1 rounded-full text-[12px]">Current Word</span>
            </div>
            {history.length > 0 && (
              <div className="space-y-2">
                <div className="text-2xl font-extrabold text-[#2F2E41] uppercase">{history[history.length - 1]}</div>
                <p className="text-[15px] leading-relaxed text-[#666]">
                  Tap any word in the ladder to see its definition here.
                </p>
                <div className="mt-5 text-[12px] text-[#999] italic">
                  Tip: Only one letter to go before the final transformation!
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Footer - Desktop Only */}
        <footer className="hidden lg:flex col-span-2 gap-5 justify-center items-center">
          <Button 
            variant="outline" 
            className="vibrant-btn bg-white text-[#2F2E41] border-3 border-[#EEE]"
            onClick={() => setHistory(history.slice(0, -1))}
            disabled={history.length <= 1 || isWin}
          >
            Undo Move
          </Button>
          <Button 
            variant="outline" 
            className="vibrant-btn bg-white text-[#2F2E41] border-3 border-[#EEE]"
            onClick={resetLevel}
          >
            Reset Level
          </Button>
          <Button 
            variant="outline" 
            className="vibrant-btn bg-white text-[#2F2E41] border-3 border-[#EEE]"
            onClick={showSolution}
            disabled={isWin}
          >
            Show Solution
          </Button>
          <Button 
            className="vibrant-btn bg-[#4ECDC4] text-white shadow-[0_4px_0_#3CB3AA]"
            onClick={getHint}
            disabled={isHintLoading || isWin}
          >
            💡 Get Hint 
            <span className="opacity-60 text-[12px] font-normal">(Free)</span>
          </Button>
        </footer>

        {/* Mobile Footer Actions */}
        <div className="lg:hidden flex gap-2 p-3 bg-white border-t border-[#EEE]">
          <Button 
            className="flex-1 h-12 rounded-xl font-black bg-[#4ECDC4] text-white shadow-[0_4px_0_#3CB3AA]"
            onClick={showSolution}
            disabled={isWin}
          >
            Solution
          </Button>
          <Button 
            className="flex-1 h-12 rounded-xl font-black bg-[#FF6B6B] text-white shadow-[0_4px_0_#D64545]"
            onClick={resetLevel}
          >
            Reset
          </Button>
        </div>
        <AnimatePresence>
          {isWin && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-[100] flex items-center justify-center bg-[#2F2E41]/40 backdrop-blur-sm p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-md bg-white rounded-[32px] p-10 text-center space-y-8 shadow-2xl border-4 border-[#FF6B6B]/20"
              >
                <div className="w-24 h-24 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="w-12 h-12 text-[#FF6B6B]" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-[#2F2E41]">Level Complete!</h2>
                  <div className="flex justify-center gap-2 py-2">
                    {[1, 2, 3].map((star) => (
                      <motion.div
                        key={star}
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3 + star * 0.1, type: "spring" }}
                      >
                        <Sparkles 
                          className={cn(
                            "w-10 h-10",
                            star <= calculateStars() ? "text-[#FFE66D] fill-[#FFE66D]" : "text-[#EEE] fill-[#EEE]"
                          )} 
                        />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-lg text-[#666]">
                    You reached <span className="font-extrabold text-[#FF6B6B]">{level.targetWord}</span> in {history.length - 1} steps.
                  </p>
                  {calculateStars() < 3 && (
                    <p className="text-sm font-bold text-[#6274B3] bg-[#F0F4FF] py-2 px-4 rounded-full inline-block">
                      Try to beat it in {level.optimalSteps} steps for 3 stars!
                    </p>
                  )}
                </div>
                
                <div className="p-6 bg-[#FDF9FF] rounded-2xl flex justify-around border-2 border-[#F0F0F0]">
                  <div className="text-center">
                    <p className="text-[12px] font-bold uppercase text-[#AAA]">Your Steps</p>
                    <p className="text-3xl font-black text-[#2F2E41]">{history.length - 1}</p>
                  </div>
                  <div className="w-px h-12 bg-[#EEE]" />
                  <div className="text-center">
                    <p className="text-[12px] font-bold uppercase text-[#AAA]">Optimal</p>
                    <p className="text-3xl font-black text-[#2F2E41]">{level.optimalSteps}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1 h-14 rounded-full font-bold border-3" onClick={resetLevel}>
                    Retry
                  </Button>
                  <Button className="flex-1 h-14 rounded-full font-bold bg-[#4ECDC4] text-white shadow-[0_4px_0_#3CB3AA]" onClick={nextLevel}>
                    Next Level
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Definition Dialog */}
      <DefinitionDialog 
        definition={activeDefinition}
        isOpen={isDefOpen}
        onClose={() => setIsDefOpen(false)}
      />

      {/* Solution Dialog */}
      <SolutionDialog 
        isOpen={isSolutionOpen}
        onClose={() => setIsSolutionOpen(false)}
        solution={solutionPath}
        isLoading={isSolutionLoading}
      />
    </div>
  );
}
