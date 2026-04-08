import { AnimatePresence, motion } from 'framer-motion';
import { Trash2, Calendar } from 'lucide-react';
import { Note } from './calendar';

interface NotesSectionProps {
  notes: Note[];
  onNoteChange: (id: string, value: string) => void;
  onDeleteNote: (id: string) => void;
  selectedDateKey: string | null;
  onHoverNote: (dateKey: string | null) => void;
}

export default function NotesSection({ 
  notes, 
  onNoteChange, 
  onDeleteNote,
  selectedDateKey,
  onHoverNote
}: NotesSectionProps) {
  
  const formatDate = (dateKey: string | null) => {
    if (!dateKey) return "Not Scheduled";
    const [y, m, d] = dateKey.split('-');
    const date = new Date(parseInt(y), parseInt(m), parseInt(d));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
        <div className="grid grid-cols-1 gap-4 pb-4">
        <AnimatePresence mode="popLayout">
          {notes.map((note) => {
            const isHighlighted = selectedDateKey && note.dateKey === selectedDateKey;
            
            return (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                onMouseEnter={() => onHoverNote(note.dateKey)}
                onMouseLeave={() => onHoverNote(null)}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  borderColor: isHighlighted ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 255, 255, 0.4)',
                  backgroundColor: isHighlighted ? 'rgba(59, 130, 246, 0.05)' : 'rgba(255, 255, 255, 0.7)',
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`group relative glass p-5 rounded-[1.5rem] border-2 shadow-sm hover:shadow-xl transition-all duration-300 ${isHighlighted ? 'ring-2 ring-blue-400/20' : ''}`}
              >
                <div className="flex gap-4 items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                       <Calendar size={10} className={note.dateKey ? "text-blue-500" : "text-slate-300"} />
                       <span className={`text-[10px] font-bold uppercase tracking-wider ${note.dateKey ? "text-blue-500" : "text-slate-400"}`}>
                         {formatDate(note.dateKey)}
                       </span>
                    </div>
                    <textarea
                      value={note.text}
                      onChange={(e) => onNoteChange(note.id, e.target.value)}
                      placeholder="Share a celestial thought..."
                      rows={2}
                      className="w-full bg-transparent text-sm text-slate-700 placeholder-slate-300 focus:outline-none resize-none leading-relaxed font-medium"
                    />
                  </div>
                  
                  <button 
                    onClick={() => onDeleteNote(note.id)}
                    className="p-2 text-slate-300 hover:text-red-400 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {isHighlighted && (
                  <motion.div 
                    layoutId="highlight-glow"
                    className="absolute inset-0 rounded-[1.5rem] bg-blue-400/5 -z-10 blur-xl"
                  />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        </div>

        {notes.length === 0 && (
           <div className="text-center py-10">
              <p className="text-slate-400 text-sm italic">The cosmos is empty. Add an idea!</p>
           </div>
        )}
      </div>
    </div>
  );
}
