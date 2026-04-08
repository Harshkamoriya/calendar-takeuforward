import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pin, Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import { Note, HOLIDAYS, HolidayData } from './calendar';

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface PinnedDate {
  reason: string;
}

interface PinnedDates {
  [key: string]: PinnedDate;
}

interface CalendarGridProps {
  currentDate: Date;
  dateRange: DateRange;
  tempStartDate: Date | null;
  pinnedDates: PinnedDates;
  notes: Note[];
  onDateClick: (day: number) => void;
  onTogglePin: (dayResource: { day: number, month: number, year: number }) => void;
  selectedDateKey: string | null;
  onMouseEnterDay: (key: string) => void;
  onMouseLeaveDay: () => void;
  hoveredDay: string | null;
  hoveredNoteDateKey: string | null;
}

export default function CalendarGrid({
  currentDate,
  dateRange,
  tempStartDate,
  pinnedDates,
  notes,
  onDateClick,
  onTogglePin,
  selectedDateKey,
  onMouseEnterDay,
  onMouseLeaveDay,
  hoveredDay: externalHoveredDay,
  hoveredNoteDateKey,
}: CalendarGridProps) {
  const [internalHoveredDay, setInternalHoveredDay] = useState<string | null>(null);
  const hoveredDay = externalHoveredDay || internalHoveredDay;
  const setHoveredDay = (key: string | null) => {
    setInternalHoveredDay(key);
    if (key) onMouseEnterDay(key);
    else onMouseLeaveDay();
  };
  const [stardust, setStardust] = useState<{ id: number, x: number, y: number }[]>([]);
  const [rimLight, setRimLight] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setRimLight({ x, y });

    // Stardust trail
    if (Math.random() > 0.8) {
      const newParticle = { id: Date.now(), x: e.clientX - rect.left, y: e.clientY - rect.top };
      setStardust(prev => [...prev.slice(-10), newParticle]);
    }
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePointerDown = (dayResource: any) => {
    longPressTimer.current = setTimeout(() => {
      onTogglePin(dayResource);
    }, 800); 
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const isDateInRange = (day: number): boolean => {
    if (!dateRange.start || !dateRange.end) return false;
    const date = new Date(year, month, day);
    const start = new Date(dateRange.start.getFullYear(), dateRange.start.getMonth(), dateRange.start.getDate());
    const end = new Date(dateRange.end.getFullYear(), dateRange.end.getMonth(), dateRange.end.getDate());
    return date >= start && date <= end;
  };

  const isDateStart = (day: number): boolean => {
    if (!dateRange.start) return false;
    return (
      dateRange.start.getDate() === day &&
      dateRange.start.getMonth() === month &&
      dateRange.start.getFullYear() === year
    );
  };

  const isDateEnd = (day: number): boolean => {
    if (!dateRange.end) return false;
    return (
      dateRange.end.getDate() === day &&
      dateRange.end.getMonth() === month &&
      dateRange.end.getFullYear() === year
    );
  };

  const isTempStart = (day: number): boolean => {
    if (!tempStartDate) return false;
    return (
      tempStartDate.getDate() === day &&
      tempStartDate.getMonth() === month &&
      tempStartDate.getFullYear() === year
    );
  };

  const getPinnedData = (day: number) => {
    const key = `${year}-${month}-${day}`;
    return pinnedDates[key];
  };

  const getHoliday = (day: number) => {
    const key = `${year}-${month}-${day}`;
    return HOLIDAYS[key];
  };

  const hasNote = (day: number) => {
    const key = `${year}-${month}-${day}`;
    return notes.some(n => n.dateKey === key);
  };

  const getCells = () => {
    const cells = [];
    const startDay = firstDay === 0 ? 6 : firstDay - 1;

    // Previous month's days
    for (let i = startDay - 1; i >= 0; i--) {
      cells.push(
        <div
          key={`prev-${i}`}
          className="aspect-square flex items-center justify-center text-slate-300 font-medium text-base opacity-40 shrink-0"
        >
          {daysInPrevMonth - i}
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${month}-${day}`;
      const inRange = isDateInRange(day);
      const isStart = isDateStart(day);
      const isEnd = isDateEnd(day);
      const isTemp = isTempStart(day);
      const pinnedData = getPinnedData(day);
      const holidayData = getHoliday(day) as HolidayData | undefined;
      const linkedNote = hasNote(day);
      const isSelected = selectedDateKey === dateKey;
      const isNoteHighlighted = hoveredNoteDateKey === dateKey;

      cells.push(
        <div 
          key={`cell-${day}`} 
          className="relative aspect-square group"
          onMouseEnter={() => setHoveredDay(dateKey)}
          onMouseLeave={() => setHoveredDay(null)}
        >
          <motion.button
            whileHover={{ scale: 1.1, zIndex: 20 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDateClick(day)}
            onPointerDown={() => handlePointerDown({ day, month, year })}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={(e) => {
              e.preventDefault();
              onTogglePin({ day, month, year });
            }}
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
              border: isNoteHighlighted ? '2px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
            }}
            className={`w-full h-full relative flex items-center justify-center text-base font-bold rounded-[1.5rem] transition-all duration-500
              ${pinnedData ? 'pinned-glow' : ''}
              ${isSelected ? 'ring-4 ring-blue-400/30' : ''}
              ${isNoteHighlighted ? 'shadow-[0_0_30px_rgba(59,130,246,0.3)] bg-blue-50/30' : ''}
              ${(isStart || isEnd)
                ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/40 z-10'
                : isTemp
                ? 'bg-blue-100 text-blue-700'
                : inRange
                ? 'bg-blue-50 text-blue-600'
                : holidayData
                ? 'bg-rose-50 text-rose-600 shadow-sm border border-rose-100/50'
                : pinnedData
                ? 'bg-white text-yellow-600 shadow-xl shadow-yellow-200 border border-yellow-100'
                : 'text-slate-700 hover:bg-white hover:shadow-2xl hover:-translate-y-1'
              }
            `}
          >
            <motion.span 
              className="relative z-10"
              animate={hoveredDay === dateKey || isNoteHighlighted ? { scale: 1.3, rotateY: 360 } : {}}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              {day}
            </motion.span>
            
            {/* Liquid Range Indicator */}
            {inRange && !isStart && !isEnd && (
               <motion.div 
                 layoutId="selection-range"
                 className="absolute inset-0 bg-blue-50/50 -z-10"
               />
            )}

            {/* Pin Icon */}
            {pinnedData && (
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                className="absolute -top-1 -right-1 p-1 bg-yellow-400 rounded-full text-white shadow-md z-20"
              >
                <Pin size={10} fill="currentColor" />
              </motion.div>
            )}

            {/* Holiday Sparkle */}
            {holidayData && (
              <div className="absolute top-2 right-2 text-rose-400 drop-shadow-sm">
                <Sparkles size={8} className="animate-pulse" />
              </div>
            )}

            {/* Idea Dots */}
            {linkedNote && (
               <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 className="absolute bottom-2.5 flex gap-0.5"
               >
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
               </motion.div>
            )}
          </motion.button>

          {/* Crazy Universal Festival Popup (Stable Placement) */}
          <AnimatePresence>
            {holidayData && hoveredDay === dateKey && (
              <motion.div
                key={`festival-popup-${dateKey}`}
                initial={{ opacity: 0, scale: 0, y: 10, rotate: -10 }}
                animate={{ opacity: 1, scale: 1.2, y: -80, rotate: 0 }}
                exit={{ opacity: 0, scale: 0, y: 10, rotate: 10 }}
                className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-50 pointer-events-none"
              >
                <motion.div 
                  className="glass p-5 rounded-[2.5rem] border-2 shadow-2xl flex flex-col items-center gap-2 min-w-[160px] bg-white/95"
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${holidayData.color} flex items-center justify-center text-4xl shadow-lg relative overflow-hidden mb-1`}>
                    {holidayData.theme === 'explode' && (
                      <motion.div 
                        animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-yellow-400/30 blur-md"
                      />
                    )}
                    <motion.div 
                      animate={holidayData.theme === 'float' ? { y: [0, -15, 0], rotate: [0, 10, -10, 0] } : {}}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="relative z-10"
                    >
                      {holidayData.icon}
                    </motion.div>
                    
                    {holidayData.theme === 'splash' && (
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-cyan-400/20 animate-[spin_10s_linear_infinite]" />
                    )}
                  </div>
                  
                  <div className="text-center px-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 leading-none">Celebration</p>
                    <p className="text-sm font-black text-slate-900 whitespace-nowrap tracking-tight">{holidayData.name}</p>
                  </div>
                </motion.div>
                <div className="w-5 h-5 bg-white border-r-2 border-b-2 rotate-45 -mt-2.5 shadow-xl border-white/50" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Milestone Tooltip */}
          <AnimatePresence>
            {pinnedData && hoveredDay === dateKey && !holidayData && (
              <motion.div 
                initial={{ opacity: 0, scale: 0, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all"
              >
                <div className="bg-slate-900 text-white text-[10px] font-black px-5 py-3 rounded-2xl whitespace-nowrap shadow-2xl border border-white/10 uppercase tracking-[0.2em]">
                  {pinnedData.reason}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    // Next month's days
    const remainingCells = 42 - cells.length;
    for (let day = 1; day <= remainingCells; day++) {
      cells.push(
        <div
          key={`next-${day}`}
          className="aspect-square flex items-center justify-center text-slate-300 font-medium text-base opacity-40 shrink-0"
        >
          {day}
        </div>
      );
    }

    return cells;
  };

  return (
    <div 
      className="bento-tile overflow-visible p-10 relative"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        background: `radial-gradient(circle at ${rimLight.x}% ${rimLight.y}%, rgba(59, 130, 246, 0.05) 0%, transparent 50%), rgba(255, 255, 255, 0.6)`
      }}
    >
      {/* Stardust Trail */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden rounded-[2.5rem]">
        <AnimatePresence>
          {stardust.map(p => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px]"
              style={{ left: p.x, top: p.y }}
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-7 gap-3 mb-8">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center font-black text-[11px] tracking-[0.2em] text-slate-300 uppercase opacity-80"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-6">
        {getCells()}
      </div>

      <AnimatePresence>
        {(dateRange.start || tempStartDate) && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="mt-10 p-6 glass rounded-[2.5rem] border border-white shadow-2xl shadow-blue-500/5"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-500/30">
                <CalendarIcon size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-0.5">Planning Mode</p>
                <p className="text-base font-black text-slate-900 tracking-tight">
                  {tempStartDate
                    ? tempStartDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                    : `${dateRange.start?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — ${dateRange.end?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
