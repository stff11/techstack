import { createContext, useContext, useEffect, useState } from "react";
import type { Memory } from "../types/memory";

const STORAGE_KEY = "tech-stack-memories";

interface MemoriesContextValue {
  memories: Memory[];
  addMemory: (memory: Memory) => void;
  deleteMemory: (id: string) => void;
}

const MemoriesContext = createContext<MemoriesContextValue | undefined>(
  undefined
);

export function MemoriesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [memories, setMemories] = useState<Memory[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        console.error("Failed to parse stored memories");
      }
    }
    return [
      {
        id: "1",
        title: "NextAuth + App Router",
        type: "gotcha",
        tags: ["nextjs", "auth"],
        content: "Remember to export handler as both GET and POST in route.js",
        createdAt: "2026-01-05",
      },
    ];
  });


  // Save memories whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
  }, [memories]);

  const addMemory = (memory: Memory) => {
    setMemories((prev) => [memory, ...prev]);
  };

  const deleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MemoriesContext.Provider
      value={{ memories, addMemory, deleteMemory }}
    >
      {children}
    </MemoriesContext.Provider>
  );
}

export function useMemories() {
  const ctx = useContext(MemoriesContext);
  if (!ctx) {
    throw new Error("useMemories must be used within MemoriesProvider");
  }
  return ctx;
}