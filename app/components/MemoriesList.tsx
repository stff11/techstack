import type { Memory } from '../types/memory';

interface MemoriesListProps {
  memories: Memory[];
}

const MemoriesList = ({ memories }: MemoriesListProps) => {
  if (!Array.isArray(memories)) {
    throw new Error('Memories prop must be an array!');
  }

  return (
    <ul>
      {memories.length > 0 ? (
        memories.map((memory, index) => (
          <li key={index}>
            <h2>{memory.title}</h2>
            <p>Type: {memory.type}</p>
          </li>
        ))
      ) : (
        <li>No memories to show!</li>
      )}
    </ul>
  );
};

export default  MemoriesList ;