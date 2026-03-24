import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const blur = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <motion.section 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-100"
      style={{ opacity }}
    >
      {/* Background Layer */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ scale, filter: `blur(${blur}px)` }}
      >
        <img 
          src="https://picsum.photos/seed/archive-hero/1920/1080?blur=10" 
          alt="Background" 
          className="w-full h-full object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Infinite Scrolling Text */}
      <div className="absolute bottom-12 w-full overflow-hidden whitespace-nowrap z-10 pointer-events-none">
        <motion.div 
          className="inline-block"
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.5em] font-sans text-stone-400 mx-8">
              web moment
            </span>
          ))}
        </motion.div>
        <motion.div 
          className="inline-block"
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.5em] font-sans text-stone-400 mx-8">
              web moment
            </span>
          ))}
        </motion.div>
      </div>

      {/* Center Content */}
      <div className="relative z-20 text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-serif italic font-light tracking-tight text-stone-800 mb-4"
        >
          Fragments of a Life
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1, ease: "easeOut" }}
          className="text-[11px] uppercase tracking-[0.3em] text-stone-500 font-sans"
        >
          An archive of ambiguous existence
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-12 bg-stone-300" />
      </motion.div>
    </motion.section>
  );
}
