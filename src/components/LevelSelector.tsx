import { LEVELS } from "@/lib/levels";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LayoutGrid, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LevelSelectorProps {
  currentLevelId: number;
  onSelectLevel: (id: number) => void;
  completedLevels: Record<number, number>;
}

export function LevelSelector({ currentLevelId, onSelectLevel, completedLevels }: LevelSelectorProps) {
  const difficulties = ["easy", "medium", "hard"] as const;

  return (
    <Dialog>
      <DialogTrigger render={
        <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-2">
          <LayoutGrid className="w-5 h-5" />
        </Button>
      } />
      <DialogContent className="sm:max-w-[600px] rounded-[32px] border-4 border-[#FF6B6B]/20 p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black text-[#2F2E41]">Select Level</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-8 py-4">
            {difficulties.map((difficulty) => {
              const levelGroup = LEVELS.filter(l => l.difficulty === difficulty);
              if (levelGroup.length === 0) return null;

              return (
                <div key={difficulty} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-[#AAA]">
                      {difficulty}
                    </h3>
                    <div className="h-0.5 flex-1 bg-[#EEE]" />
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
                    {levelGroup.map((level) => {
                      const isCurrent = level.id === currentLevelId;
                      const stars = completedLevels[level.id] || 0;
                      const isCompleted = stars > 0;

                      return (
                        <Button
                          key={level.id}
                          variant={isCurrent ? "default" : "outline"}
                          className={cn(
                            "h-14 w-full relative group rounded-xl font-black text-lg shadow-[0_4px_0_rgba(0,0,0,0.05)] transition-all",
                            isCurrent && "bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-[0_4px_0_#D64545] scale-105",
                            !isCurrent && isCompleted && "border-[#4ECDC4] text-[#4ECDC4] bg-[#F8FFF9]",
                            !isCurrent && !isCompleted && "border-[#EEE] text-[#2F2E41] bg-white"
                          )}
                          onClick={() => onSelectLevel(level.id)}
                        >
                          <div className="flex flex-col items-center">
                            <span className="font-mono">{level.id}</span>
                            {isCompleted && (
                              <div className="flex gap-0.5 mt-0.5">
                                {[1, 2, 3].map((s) => (
                                  <div 
                                    key={s} 
                                    className={cn(
                                      "w-1.5 h-1.5 rounded-full",
                                      s <= stars ? "bg-[#FFE66D]" : "bg-[#EEE]"
                                    )} 
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                          {isCompleted && stars === 3 && (
                            <CheckCircle2 className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white rounded-full text-[#4ECDC4] shadow-sm" />
                          )}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
