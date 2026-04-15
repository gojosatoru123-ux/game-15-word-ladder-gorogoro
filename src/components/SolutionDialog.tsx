import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface SolutionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  solution: string[] | null;
  isLoading: boolean;
}

export function SolutionDialog({ isOpen, onClose, solution, isLoading }: SolutionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] rounded-[32px] border-4 border-[#4ECDC4]/20 p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black text-[#2F2E41] flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-[#FFE66D]" />
            Solution
          </DialogTitle>
        </DialogHeader>

        <div className="py-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <div className="w-12 h-12 border-4 border-[#4ECDC4] border-t-transparent rounded-full animate-spin" />
              <p className="font-bold text-[#666]">Loading solution...</p>
            </div>
          ) : solution ? (
            <ScrollArea className="max-h-[50vh] pr-4">
              <div className="space-y-3">
                {solution.map((word, index) => (
                  <motion.div 
                    key={word}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F0F4FF] flex items-center justify-center font-black text-[#6274B3] text-sm shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-white border-2 border-[#EEE] rounded-xl px-5 py-3 font-black text-xl tracking-widest text-[#2F2E41] shadow-sm">
                      {word.toUpperCase()}
                    </div>
                    {index < solution.length - 1 && (
                      <ArrowRight className="w-5 h-5 text-[#AAA]" />
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-[#FFF9E6] rounded-xl border-2 border-[#FFE66D]/30 text-sm text-[#856404] font-medium italic">
                Note: This is one possible solution. There might be shorter or different paths!
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#D64545] font-bold">Could not generate a solution. Please try again.</p>
            </div>
          )}
        </div>

        <Button 
          className="w-full h-14 rounded-full font-black text-lg bg-[#4ECDC4] text-white shadow-[0_4px_0_#3CB3AA]"
          onClick={onClose}
        >
          Got it!
        </Button>
      </DialogContent>
    </Dialog>
  );
}
