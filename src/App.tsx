import Hero from './components/Hero';
import Archive from './components/Archive';
import { motion } from 'motion/react';

export default function App() {
  return (
    <main className="bg-stone-100 selection:bg-stone-200 selection:text-stone-600">
      {/* Navigation - Minimal */}
      <nav className="fixed top-0 left-0 w-full z-40 p-8 flex justify-between items-center mix-blend-difference pointer-events-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-[10px] uppercase tracking-[0.5em] text-stone-400 font-sans pointer-events-auto"
        >
          Web Moment
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.2 }}
          className="text-[10px] uppercase tracking-[0.5em] text-stone-400 font-sans pointer-events-auto"
        >
          Archive v1.0
        </motion.div>
      </nav>

      <Hero />
      <Archive />

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-stone-200 bg-stone-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-sans">
              © 2026 Web Moment
            </p>
            <p className="text-[9px] text-stone-400 font-sans max-w-xs leading-relaxed">
              An experimental art project exploring the fragmentation of digital identity and the persistence of memory.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone-500 font-sans">Contact</p>
              <p className="text-[10px] text-stone-400 font-sans">archive@webmoment.art</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone-500 font-sans">Location</p>
              <p className="text-[10px] text-stone-400 font-sans">Distributed Network</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
