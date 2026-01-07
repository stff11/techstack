import type { Memory } from '../types/memory';

interface MemoryDetailProps {
  memory: Memory;
}

const MemoryDetail = ({ memory }: MemoryDetailProps) => {
  return (
    <div>
      <h2>{memory.title}</h2>
      <p>Type: {memory.type}</p>
      <p>Tags: {memory.tags.join(', ')}</p>
      <p>{memory.content}</p>
    </div>
  );
};

export default MemoryDetail;