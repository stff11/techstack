import type { Route } from "./+types/home";
import { useState, useMemo, useEffect } from "react";
import { useMemories } from "../context/MemoriesContext";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tech Stack Memory" },
    { name: "description", content: "Your personal dev knowledge base" },
  ];
}

export default function Home() {
  const { memories, deleteMemory } = useMemories();
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMemories = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return memories.filter((memory) =>
      memory.title.toLowerCase().includes(q) ||
      memory.content.toLowerCase().includes(q) ||
      memory.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [memories, searchQuery]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setSearchQuery(searchInput);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchInput]);

  return (
    <main style={{ padding: "1rem" }}>
      <h1>Tech Stack Memory</h1>

      <input
        type="search"
        placeholder="Search memories..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        style={{
          width: "100%",
          padding: "0.5rem",
          marginBottom: "1rem",
        }}
      />

      {filteredMemories.length === 0 && <p>No matching memories.</p>}

      {filteredMemories.map((memory) => (
        <article
          key={memory.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "6px",
            padding: "0.75rem",
            marginBottom: "0.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div>
              <h3>{memory.title}</h3>
              <small>{memory.type}</small>
            </div>
            <button
              onClick={() => deleteMemory(memory.id)}
              aria-label="Delete memory"
              style={{
                marginLeft: "auto",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--danger)",
                fontSize: "1.1rem",
              }}
            >
              🗑
            </button>
          </div>
          <p>{memory.content}</p>

          <div>
            {memory.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "0.75rem",
                  marginRight: "0.5rem",
                  opacity: 0.7,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </main>
  );
}