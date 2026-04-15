import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface WordLadderProps {
  history: string[];
  targetWord: string;
  onWordClick: (word: string) => void;
}

export function WordLadder({ history, targetWord, onWordClick }: WordLadderProps) {
  const ladderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ladderRef.current) {
      ladderRef.current.scrollTop = ladderRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div 
      ref={ladderRef}
      className="flex flex-col items-center gap-4 w-full max-w-md mx-auto py-4 overflow-y-auto"
    >
      <AnimatePresence initial={false}>
        {history.map((word, index) => {
          const isLast = index === history.length - 1;
          const prevWord = index > 0 ? history[index - 1] : null;
          
          return (
            <motion.div
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center w-full"
            >
              <div 
                className="word-row flex gap-2.5 relative cursor-pointer group"
                onClick={() => onWordClick(word)}
              >
                {word.split("").map((char, i) => {
                  const isChanged = prevWord && prevWord[i] !== char;
                  return (
                    <div 
                      key={i} 
                      className={cn(
                        "vibrant-tile",
                        isLast && "bg-[#FF6B6B] border-[#FF6B6B] text-white shadow-[0_4px_0_#D64545] scale-105",
                        !isLast && isChanged && "bg-[#FFF9E6] border-[#FFE66D] text-[#B28900]",
                        !isLast && !isChanged && "bg-[#F8FFF9] border-[#4ECDC4] text-[#4ECDC4]"
                      )}
                    >
                      {char}
                    </div>
                  );
                })}
              </div>

              {!isLast && (
                <div className="connector w-1 h-4 bg-[#E0E0E0] rounded-full my-1" />
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>

      {history.length > 0 && targetWord && history[history.length - 1].toUpperCase() !== targetWord.toUpperCase() && (
        <div className="flex flex-col items-center w-full mt-4 opacity-30">
          <div className="connector w-1 h-4 bg-[#E0E0E0] rounded-full mb-1" />
          <div className="word-row flex gap-2.5">
            {Array.from({ length: targetWord.length }).map((_, i) => (
              <div key={i} className="vibrant-tile bg-transparent border-dashed">
                _
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
