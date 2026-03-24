import { motion, AnimatePresence } from 'motion/react';
import { Memory } from '../constants';
import { X } from 'lucide-react';

interface Props {
  memory: Memory | null;
  onClose: () => void;
}

export default function ImageModal({ memory, onClose }: Props) {
  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-8 md:p-24"
        >
          {/* Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 max-w-4xl w-full flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative group">
              <motion.img
                layoutId={`memory-img-${memory.id}`}
                src={memory.imageUrl.replace('blur=10', 'blur=4').replace('blur=8', 'blur=3').replace('blur=12', 'blur=5').replace('blur=15', 'blur=6')}
                alt="Enlarged memory"
                className="max-h-[70vh] w-auto object-contain rounded-sm shadow-2xl"
                style={{ filter: 'blur(2px) grayscale(0.2)' }}
                referrerPolicy="no-referrer"
              />
              
              <button 
                onClick={onClose}
                className="absolute -top-12 right-0 text-stone-400 hover:text-white transition-colors"
              >
                <X size={20} strokeWidth={1} />
              </button>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-8 text-center"
            >
              <p className="text-stone-300 font-serif italic text-lg md:text-xl max-w-2xl">
                "{memory.note}"
              </p>
              <p className="mt-4 text-[9px] uppercase tracking-[0.4em] text-stone-500 font-sans">
                Fragment ID: {memory.id.padStart(4, '0')}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
