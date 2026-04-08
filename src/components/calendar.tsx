import { ChevronLeft, ChevronRight, Sparkles, Share2, Pin, Clock, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import NotesSection from './NotesSection';
import CalendarGrid from './calendarGrid';

interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  text: string;
  dateKey: string | null;
}

interface PinnedDate {
  reason: string;
}

interface PinnedDates {
  [key: string]: PinnedDate;
}

// Enriched Holidays for 2026 (Universal Theme Engine)
export interface HolidayData {
  name: string;
  theme: 'float' | 'explode' | 'splash' | 'glow' | 'party';
  icon: string;
  color: string;
}

export const HOLIDAYS: { [key: string]: HolidayData } = {
  '2026-0-1': { name: 'New Year\'s Day', theme: 'party', icon: '🎆', color: 'from-blue-400 to-purple-500' },
  '2026-0-14': { name: 'Makar Sankranti', theme: 'float', icon: '🪁', color: 'from-orange-400 to-yellow-500' },
  '2026-0-26': { name: 'Republic Day', theme: 'glow', icon: '🇮🇳', color: 'from-orange-500 via-white to-green-500' },
  '2026-2-17': { name: 'Maha Shivratri', theme: 'glow', icon: '🕉️', color: 'from-orange-600 to-red-500' },
  '2026-2-20': { name: 'Holi', theme: 'splash', icon: '🎨', color: 'from-pink-500 via-yellow-400 to-cyan-500' },
  '2026-3-3': { name: 'Good Friday', theme: 'glow', icon: '✝️', color: 'from-slate-500 to-slate-700' },
  '2026-3-5': { name: 'Easter', theme: 'float', icon: '🥚', color: 'from-green-400 to-blue-400' },
  '2026-3-14': { name: 'Ambedkar Jayanti', theme: 'glow', icon: '⚖️', color: 'from-blue-700 to-blue-900' },
  '2026-4-1': { name: 'Labour Day', theme: 'glow', icon: '🛠️', color: 'from-red-600 to-red-800' },
  '2026-7-15': { name: 'Independence Day', theme: 'glow', icon: '🇮🇳', color: 'from-orange-500 via-white to-green-500' },
  '2026-9-2': { name: 'Gandhi Jayanti', theme: 'glow', icon: '👓', color: 'from-slate-400 to-slate-600' },
  '2026-10-31': { name: 'Diwali', theme: 'explode', icon: '🪔', color: 'from-yellow-400 via-orange-500 to-red-600' },
  '2026-11-25': { name: 'Christmas Day', theme: 'float', icon: '🎄', color: 'from-green-600 to-red-600' },
};

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<Note[]>([]);
  const [tempStartDate, setTempStartDate] = useState<Date | null>(null);
  const [direction, setDirection] = useState(0);
  
  const [pinnedDates, setPinnedDates] = useState<PinnedDates>({});
  const [showPinModal, setShowPinModal] = useState(false);
  const [pendingPinDate, setPendingPinDate] = useState<string | null>(null);
  const [pinReason, setPinReason] = useState('');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [hoveredNoteDateKey, setHoveredNoteDateKey] = useState<string | null>(null);

  // Selected Date for Sync
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  const monthKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;

  // Persistence for Notes
  useEffect(() => {
    const savedNotes = localStorage.getItem(`celestial-notes-v2`);
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      // Default 4 ideas
      setNotes([
        { id: Math.random().toString(36).substr(2, 9), text: '', dateKey: null },
        { id: Math.random().toString(36).substr(2, 9), text: '', dateKey: null },
        { id: Math.random().toString(36).substr(2, 9), text: '', dateKey: null },
        { id: Math.random().toString(36).substr(2, 9), text: '', dateKey: null },
      ]);
    }
  }, []);

  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem(`celestial-notes-v2`, JSON.stringify(notes));
    }
  }, [notes]);

  // Persistence for Pinned Dates
  useEffect(() => {
    const savedPins = localStorage.getItem('celestial-pins');
    if (savedPins) {
      setPinnedDates(JSON.parse(savedPins));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('celestial-pins', JSON.stringify(pinnedDates));
  }, [pinnedDates]);

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
    
    setSelectedDateKey(dateKey);

    if (!tempStartDate) {
      setTempStartDate(selectedDate);
    } else {
      if (selectedDate < tempStartDate) {
        setDateRange({ start: selectedDate, end: tempStartDate });
      } else {
        setDateRange({ start: tempStartDate, end: selectedDate });
      }
      setTempStartDate(null);
    }
  };

  const addNote = () => {
    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      text: '',
      dateKey: selectedDateKey, // Auto-link to selected date if present
    };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const handleNoteChange = (id: string, value: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, text: value } : n));
  };

  const handleTogglePin = (dayResource: { day: number, month: number, year: number }) => {
    const dateKey = `${dayResource.year}-${dayResource.month}-${dayResource.day}`;
    
    if (pinnedDates[dateKey]) {
      const newPins = { ...pinnedDates };
      delete newPins[dateKey];
      setPinnedDates(newPins);
    } else {
      setPendingPinDate(dateKey);
      setPinReason('');
      setShowPinModal(true);
    }
  };

  const confirmPin = () => {
    if (pendingPinDate && pinReason.trim()) {
      setPinnedDates({
        ...pinnedDates,
        [pendingPinDate]: { reason: pinReason }
      });
      setShowPinModal(false);
      setPendingPinDate(null);
    }
  };

  const handleClearSelection = () => {
    setDateRange({ start: null, end: null });
    setTempStartDate(null);
    setSelectedDateKey(null);
  };

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    handleClearSelection();
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    handleClearSelection();
  };

  const calculateRangeStats = () => {
    if (!dateRange.start || !dateRange.end) return null;
    const diffTime = Math.abs(dateRange.end.getTime() - dateRange.start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    let workDays = 0;
    const curDate = new Date(dateRange.start);
    while (curDate <= dateRange.end) {
      const dayOfWeek = curDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) workDays++;
      curDate.setDate(curDate.getDate() + 1);
    }
    
    return { total: diffDays, work: workDays, weekends: diffDays - workDays };
  };

  const rangeStats = calculateRangeStats();

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900 pb-20 overflow-x-hidden">
      <div className="mesh-gradient" />

      <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-16">
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tighter mb-2">
              Celestial <span className="text-gradient">Calendar</span>
            </h2>
            <p className="text-slate-400 font-medium flex items-center gap-2">
              <Sparkles size={14} className="text-blue-400" />
              Dynamic Milestone Dashboard
            </p>
          </div>

          <div className="flex items-center gap-3 glass p-2 rounded-[2rem] border border-white shadow-xl shadow-blue-500/5">
             <button
              onClick={handlePrevMonth}
              className="p-4 hover:bg-white rounded-[1.5rem] transition-all hover:scale-105 active:scale-95 group"
            >
              <ChevronLeft size={24} className="text-slate-600 group-hover:text-blue-600 transition-colors" />
            </button>
            <div className="px-6 py-2 text-xl font-bold text-slate-800 min-w-[200px] text-center">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <button
              onClick={handleNextMonth}
              className="p-4 hover:bg-white rounded-[1.5rem] transition-all hover:scale-105 active:scale-95 group"
            >
              <ChevronRight size={24} className="text-slate-600 group-hover:text-blue-600 transition-colors" />
            </button>
          </div>
          
          <div className="hidden lg:flex items-center gap-4">
             <button className="p-4 glass rounded-full hover:bg-white hover:scale-110 transition-all group">
                <Share2 size={20} className="text-slate-500 group-hover:text-blue-500 transition-colors" />
             </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 flex flex-col gap-10">
            <HeroSection currentDate={currentDate} />
            
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={monthKey}
                custom={direction}
                variants={{
                  enter: (direction: number) => ({
                    rotateY: direction > 0 ? 90 : -90,
                    opacity: 0,
                    transformOrigin: direction > 0 ? "right" : "left",
                  }),
                  center: {
                    rotateY: 0,
                    opacity: 1,
                    transformOrigin: "center",
                  },
                  exit: (direction: number) => ({
                    rotateY: direction > 0 ? -90 : 90,
                    opacity: 0,
                    transformOrigin: direction > 0 ? "left" : "right",
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 25,
                }}
                style={{ perspective: 2000 }}
                className="w-full h-full"
              >
                <CalendarGrid
                  currentDate={currentDate}
                  dateRange={dateRange}
                  tempStartDate={tempStartDate}
                  pinnedDates={pinnedDates}
                  notes={notes}
                  onDateClick={handleDateClick}
                  onTogglePin={handleTogglePin}
                  selectedDateKey={selectedDateKey}
                  onMouseEnterDay={(key) => setHoveredDay(key)}
                  onMouseLeaveDay={() => setHoveredDay(null)}
                  hoveredDay={hoveredDay}
                  hoveredNoteDateKey={hoveredNoteDateKey}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-10">
            {/* 
              Task List:
              - [x] Refactor `calendarGrid.tsx` for Popup Stability
              - [x] Separate `AnimatePresence` from `motion.button`
              - [x] Fix the React crash in `framer-motion`
              - [x] Implement Mobile Long-Press for Pinning
              - [x] Add pointer event timer logic
              - [x] Trigger `onTogglePin` after 1 second hold
              - [x] Add "Crazy" Celestial Animations
              - [x] Implement Magnetic Mouse Aura (3D Number Bulge)
              - [x] Implement Celestial Vortex Month Transition in `calendar.tsx`
              - [x] Final Polish of "Clear Cosmic Focus" Button
              - [x] Apply "Glowing Gold" and increased padding
            */}
            <AnimatePresence mode="wait">
              {rangeStats ? (
                <motion.div 
                  key="range-insight"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bento-tile bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-blue-500/30"
                >
                   <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                        <Clock className="text-white" size={24} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Time Insight</span>
                   </div>
                   <h3 className="text-4xl font-black mb-1">{rangeStats.total} Days</h3>
                   <p className="text-blue-100/80 text-sm mb-6">Selected Planning Period</p>
                   
                   <div className="space-y-4">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(rangeStats.work / rangeStats.total) * 100}%` }}
                          className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/60">
                        <span>{rangeStats.work} Work Days</span>
                        <span>{Math.round((rangeStats.work / rangeStats.total) * 100)}% Focus</span>
                      </div>
                   </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="milestones"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bento-tile overflow-hidden"
                >
                   <div className="flex justify-between items-center mb-6">
                      <h4 className="text-slate-900 text-lg font-bold">Celestial Pins</h4>
                      <div className="p-2 bg-yellow-50 rounded-xl text-yellow-600">
                        <Pin size={16} />
                      </div>
                   </div>
                   
                   <div className="space-y-5 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {Object.keys(pinnedDates).length === 0 ? (
                        <p className="text-slate-400 text-sm italic leading-relaxed">Double-click a date to mark a cosmic event.</p>
                      ) : (
                        Object.entries(pinnedDates).map(([key, data]) => (
                          <div key={key} className="flex gap-4 items-center group">
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.8)]" />
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-800">{data.reason}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{key}</p>
                            </div>
                          </div>
                        ))
                      )}
                   </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="lg:col-span-4 flex flex-col gap-10 max-h-[calc(100vh-200px)] lg:sticky lg:top-32">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-2xl font-black text-slate-900 tracking-tight">Monthly Memos</h3>
                 <button 
                  onClick={addNote}
                  className="p-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:scale-110 active:scale-95 transition-all"
                  title="Add New Idea"
                 >
                   <Plus size={20} strokeWidth={3} />
                 </button>
              </div>

              <NotesSection 
                notes={notes} 
                onNoteChange={handleNoteChange} 
                onDeleteNote={deleteNote}
                selectedDateKey={selectedDateKey}
                onHoverNote={(key) => setHoveredNoteDateKey(key)}
              />
              
              <div className="mt-10 pt-8 border-t border-slate-100/80">
                <AnimatePresence>
                  {(dateRange.start || tempStartDate) && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(234, 179, 8, 0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={handleClearSelection}
                      className="w-full flex items-center justify-center gap-5 py-10 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white rounded-[3rem] transition-all shadow-2xl shadow-yellow-200 font-black text-lg uppercase tracking-widest border-2 border-white/20 hover:shadow-[0_0_50px_rgba(251,191,36,0.6)]"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                      >
                        <Sparkles size={24} fill="currentColor" />
                      </motion.div>
                      Clear Cosmic Focus
                    </motion.button>
                  )}
                </AnimatePresence>
                <p className="text-[11px] text-center text-slate-400 mt-5 font-medium leading-relaxed">
                   Syncing with your local celestial vault.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Milestone Modal */}
      <AnimatePresence>
        {showPinModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="w-full max-w-md glass p-12 rounded-[3.5rem] shadow-[0_32px_64px_rgba(0,0,0,0.2)] border border-white"
            >
              <div className="flex gap-5 items-center mb-8">
                <div className="p-4 bg-yellow-400 rounded-2xl text-white shadow-2xl shadow-yellow-400/30">
                  <Pin size={28} strokeWidth={2.5} />
                </div>
                <div>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tight">Set Milestone</h3>
                   <p className="text-slate-500 text-sm font-medium">Capture the cosmic moment.</p>
                </div>
              </div>
              
              <input 
                autoFocus
                value={pinReason}
                onChange={(e) => setPinReason(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && confirmPin()}
                placeholder="Ex: Mars Landing, Birthday..."
                className="w-full bg-slate-100/80 border-none rounded-2xl px-8 py-5 text-slate-800 placeholder-slate-400 focus:ring-4 focus:ring-yellow-400/20 outline-none mb-10 transition-all font-bold"
              />
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowPinModal(false)}
                  className="flex-1 py-5 text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmPin}
                  className="flex-1 py-5 bg-yellow-400 text-white rounded-[1.5rem] font-bold text-sm hover:bg-yellow-500 transition-all shadow-xl shadow-yellow-400/20"
                >
                  Pin Milestone
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
