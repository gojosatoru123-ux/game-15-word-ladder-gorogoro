import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { WordDefinition } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface DefinitionDialogProps {
  definition: WordDefinition | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DefinitionDialog({ definition, isOpen, onClose }: DefinitionDialogProps) {
  if (!definition) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] rounded-[32px] border-4 border-[#4ECDC4]/20 p-8">
        <DialogHeader>
          <div className="flex items-baseline gap-3">
            <DialogTitle className="text-4xl font-black font-sans tracking-tight uppercase text-[#2F2E41]">
              {definition.word}
            </DialogTitle>
            {definition.phonetic && (
              <span className="text-[#6274B3] font-mono text-sm font-bold">
                {definition.phonetic}
              </span>
            )}
          </div>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6 py-4">
            {definition.meanings.map((meaning, idx) => (
              <div key={idx} className="space-y-3">
                <Badge variant="secondary" className="capitalize bg-[#4ECDC4]/10 text-[#4ECDC4] border-[#4ECDC4]/20 font-bold px-3 py-1">
                  {meaning.partOfSpeech}
                </Badge>
                <ul className="space-y-3">
                  {meaning.definitions.map((def, dIdx) => (
                    <li key={dIdx} className="text-[15px] leading-relaxed">
                      <p className="text-[#4A4A4A] font-medium">{def.definition}</p>
                      {def.example && (
                        <p className="text-[#999] italic mt-1 text-sm">
                          "{def.example}"
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
                {idx < definition.meanings.length - 1 && <Separator className="mt-4 bg-[#EEE]" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
