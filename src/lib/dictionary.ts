import { WordDefinition } from "../types";

export async function validateWord(word: string): Promise<boolean> {
  try {
    const cleanWord = word.trim().toLowerCase();
    if (!cleanWord) return false;

    // 1. Try DictionaryAPI first (Source of Truth for definitions)
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWord}`);
    if (response.ok) return true;
    
    // 2. Fallback to Datamuse with strict checks
    // md=d gives definitions, md=f gives frequency
    const dmResponse = await fetch(`https://api.datamuse.com/words?sp=${cleanWord}&md=df&max=1`);
    const dmData = await dmResponse.json();
    
    if (dmData.length > 0 && dmData[0].word.toLowerCase() === cleanWord) {
      const score = dmData[0].score || 0;
      const hasDefinition = dmData[0].defs && dmData[0].defs.length > 0;
      
      // If it has a definition in Datamuse and a reasonable score, it's likely a real word
      return score > 500 || hasDefinition;
    }
    
    return false;
  } catch (error) {
    console.error("Error validating word:", error);
    return false;
  }
}

export async function getDefinition(word: string): Promise<WordDefinition | null> {
  const cleanWord = word.trim().toLowerCase();
  try {
    // 1. Try DictionaryAPI
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWord}`);
    if (response.ok) {
      const data = await response.json();
      return data[0];
    }

    // 2. Fallback to Datamuse definitions
    const dmResponse = await fetch(`https://api.datamuse.com/words?sp=${cleanWord}&md=d&max=1`);
    const dmData = await dmResponse.json();

    if (dmData.length > 0 && dmData[0].word.toLowerCase() === cleanWord && dmData[0].defs) {
      // Map Datamuse format to our WordDefinition interface
      return {
        word: dmData[0].word,
        meanings: [
          {
            partOfSpeech: "word",
            definitions: dmData[0].defs.map((d: string) => {
              // Datamuse definitions often start with a part of speech tag like "n\tdefinition"
              const parts = d.split("\t");
              return {
                definition: parts.length > 1 ? parts[1] : parts[0]
              };
            })
          }
        ]
      };
    }
    
    return null;
  } catch (error) {
    console.error("Error fetching definition:", error);
    return null;
  }
}

export function isOneLetterDifferent(word1: string, word2: string): boolean {
  if (word1.length !== word2.length) return false;
  let diffCount = 0;
  for (let i = 0; i < word1.length; i++) {
    if (word1[i].toLowerCase() !== word2[i].toLowerCase()) {
      diffCount++;
    }
  }
  return diffCount === 1;
}

// BFS to find shortest path (for hints)
export async function findShortestPath(start: string, target: string): Promise<string[] | null> {
  // This is a simplified version. In a real app, we'd need a full dictionary.
  // For now, we'll rely on predefined solutions or AI if needed.
  return null; 
}
