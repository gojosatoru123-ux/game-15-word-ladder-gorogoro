import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Send, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface WordInputProps {
  currentWord: string;
  targetLength: number;
  onSubmit: (word: string) => Promise<void>;
  isLoading: boolean;
  error?: string | null;
}

export const WordInput: React.FC<WordInputProps> = ({ currentWord, targetLength, onSubmit, isLoading, error }) => {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleFocus = () => {
    // Small delay to allow keyboard to pop up
    setTimeout(() => {
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (value.length !== targetLength || isLoading) return;
    await onSubmit(value.toUpperCase());
    setValue("");
    // Keep focus after submit for faster mobile play
    inputRef.current?.focus();
  };

  return (
    <div className="w-full">
      <form 
        onSubmit={handleSubmit}
        className="relative group"
      >
        <div className="relative flex items-center bg-white border-3 border-[#EEE] rounded-2xl overflow-hidden shadow-[0_8px_0_rgba(0,0,0,0.05)]">
          <input
            ref={inputRef}
            type="text"
            maxLength={targetLength}
            value={value}
            onFocus={handleFocus}
            onChange={(e) => setValue(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))}
            placeholder={`Enter ${targetLength}-letter word...`}
            className="flex-1 bg-transparent px-4 sm:px-6 py-4 sm:py-5 text-xl sm:text-2xl font-black tracking-[0.4em] uppercase outline-none placeholder:tracking-normal placeholder:font-bold placeholder:text-[#AAA] text-[#2F2E41]"
            disabled={isLoading}
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            inputMode="text"
          />
          <Button 
            type="submit"
            size="icon"
            disabled={value.length !== targetLength || isLoading}
            className="mr-3 h-12 w-12 rounded-xl bg-[#FF6B6B] text-white shadow-[0_4px_0_#D64545] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Send className={cn("w-5 h-5", isLoading && "animate-pulse")} />
          </Button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-14 left-0 right-0 flex items-center justify-center gap-2 text-[#D64545] bg-[#FF6B6B]/10 py-2.5 px-4 rounded-xl border-2 border-[#FF6B6B]/20 backdrop-blur-sm font-bold shadow-sm"
          >
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </motion.div>
        )}
      </form>
    </div>
  );
}
