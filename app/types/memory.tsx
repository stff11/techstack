import { useState, useEffect } from 'react';

export type MemoryType =
  | "gotcha"
  | "snippet"
  | "library"
  | "command"
  | "note";

export interface Memory {
  id: string;
  title: string;
  type: MemoryType;
  tags: string[];
  content: string;
  createdAt: string;
}

const useMemory = (): Memory[] => {
  const [memories, setMemories] = useState<Memory[]>([]);
  useEffect(() => {
    // Load memories from local storage or API here
  }, []);

  return memories;
};

export default useMemory;