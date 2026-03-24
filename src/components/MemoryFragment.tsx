import { motion, useSpring, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Memory } from '../constants';
import { useMousePosition } from '../hooks/useMousePosition';

interface Props {
  memory: Memory;
  onClick: (memory: Memory) => void;
}

export default function MemoryFragment({ memory, onClick }: Props) {
  const elementRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();
  const [isHovered, setIsHovered] = useState(false);

  // Spring config for smooth movement
  const springConfig = { damping: 25, stiffness: 150 };
  const xOffset = useSpring(0, springConfig);
  const yOffset = useSpring(0, springConfig);

  // Parallax based on mouse
  const parallaxX = useSpring(0, springConfig);
  const parallaxY = useSpring(0, springConfig);

  useEffect(() => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = mouse.x - centerX;
    const dy = mouse.y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Push away logic
    const pushRadius = 300;
    if (distance < pushRadius) {
      const force = (1 - distance / pushRadius) * 40;
      xOffset.set(-dx / distance * force);
      yOffset.set(-dy / distance * force);
    } else {
      xOffset.set(0);
      yOffset.set(0);
    }

    // Subtle parallax
    const moveX = (mouse.x - window.innerWidth / 2) * 0.02;
    const moveY = (mouse.y - window.innerHeight / 2) * 0.02;
    parallaxX.set(moveX);
    parallaxY.set(moveY);

  }, [mouse, xOffset, yOffset, parallaxX, parallaxY]);

  return (
    <motion.div
      ref={elementRef}
      className="absolute cursor-pointer group"
      style={{
        left: `${memory.x}%`,
        top: `${memory.y}%`,
        x: xOffset,
        y: yOffset,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      onClick={() => onClick(memory)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative"
        style={{ x: parallaxX, y: parallaxY }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 6 + Math.random() * 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="relative overflow-hidden rounded-sm shadow-sm transition-all duration-1000">
          <motion.img
            layoutId={`memory-img-${memory.id}`}
            src={memory.imageUrl}
            alt="Memory fragment"
            className="w-48 md:w-64 aspect-[3/4] object-cover grayscale opacity-60 transition-all duration-1000"
            animate={{
              filter: isHovered ? "blur(3px) grayscale(0.5)" : "blur(10px) grayscale(1)",
              opacity: isHovered ? 0.9 : 0.6,
              scale: isHovered ? 1.05 : 1,
            }}
            referrerPolicy="no-referrer"
          />
        </div>
        
        <motion.p
          className="mt-3 text-[10px] font-serif italic text-stone-500 max-w-[180px] leading-relaxed"
          animate={{ opacity: isHovered ? 1 : 0.4 }}
        >
          {memory.note}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
