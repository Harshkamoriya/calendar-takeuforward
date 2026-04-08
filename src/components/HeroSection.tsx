import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const monthImages: { [key: number]: string } = {
  0: 'https://images.pexels.com/photos/1680140/pexels-photo-1680140.jpeg?auto=compress&cs=tinysrgb&w=1200',
  1: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1200',
  2: 'https://images.pexels.com/photos/1600984/pexels-photo-1600984.jpeg?auto=compress&cs=tinysrgb&w=1200',
  3: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=1200',
  4: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1200',
  5: 'https://images.pexels.com/photos/355321/pexels-photo-355321.jpeg?auto=compress&cs=tinysrgb&w=1200',
  6: 'https://images.pexels.com/photos/1470868/pexels-photo-1470868.jpeg?auto=compress&cs=tinysrgb&w=1200',
  7: 'https://images.pexels.com/photos/1366909/pexels-photo-1366909.jpeg?auto=compress&cs=tinysrgb&w=1200',
  8: 'https://images.pexels.com/photos/1600984/pexels-photo-1600984.jpeg?auto=compress&cs=tinysrgb&w=1200',
  9: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1200',
  10: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1200',
  11: 'https://images.pexels.com/photos/1209881/pexels-photo-1209881.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

export default function HeroSection({ currentDate }: { currentDate: Date }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const monthIndex = currentDate.getMonth();
  const imageUrl = monthImages[monthIndex];
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long' });
  const year = currentDate.getFullYear();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative h-full min-h-[300px] overflow-hidden rounded-[2.5rem] shadow-2xl glass group"
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={imageUrl}
          src={imageUrl}
          alt={`${monthName} ${year}`}
          initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <div className="glass-dark px-4 py-1.5 rounded-full text-xs font-medium text-white/90 backdrop-blur-md">
            Celestial Digest
          </div>
          <div className="text-white/50 text-xs font-mono uppercase tracking-[0.2em] animate-pulse">
            Live View
          </div>
        </div>

        <div className="space-y-1">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 text-lg font-medium tracking-tight"
          >
            {year}
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl font-bold text-white tracking-tighter"
          >
            {monthName}
          </motion.h1>
        </div>
      </div>

      {!imageLoaded && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse" />
      )}
    </motion.div>
  );
}
