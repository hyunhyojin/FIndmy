import { useState } from 'react';
import { motion } from 'motion/react';
import { MEMORIES, Memory } from '../constants';
import MemoryFragment from './MemoryFragment';
import ImageModal from './ImageModal';

export default function Archive() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  return (
    <section className="relative min-h-[200vh] w-full bg-stone-100 py-32 px-6">
      <div className="max-w-7xl mx-auto relative h-[150vh]">
        <div className="absolute top-0 left-0 w-full text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.5em] text-stone-400 font-sans"
          >
            The Archive
          </motion.h2>
        </div>

        {MEMORIES.map((memory) => (
          <MemoryFragment 
            key={memory.id} 
            memory={memory} 
            onClick={setSelectedMemory}
          />
        ))}
      </div>

      <ImageModal 
        memory={selectedMemory} 
        onClose={() => setSelectedMemory(null)} 
      />

      <div className="h-screen flex items-center justify-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-stone-400 font-serif italic text-sm max-w-md text-center leading-relaxed"
        >
          Some things are better left partially seen. The archive grows as the identity fades.
        </motion.p>
      </div>
    </section>
  );
}
