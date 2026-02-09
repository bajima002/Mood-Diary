import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const MOODS = [
  { id: "happy", label: "Happy", emoji: "😊", color: "bg-green-100 text-green-600 border-green-200" },
  { id: "excited", label: "Excited", emoji: "🤩", color: "bg-yellow-100 text-yellow-600 border-yellow-200" },
  { id: "calm", label: "Calm", emoji: "😌", color: "bg-blue-100 text-blue-600 border-blue-200" },
  { id: "tired", label: "Tired", emoji: "😴", color: "bg-slate-100 text-slate-600 border-slate-200" },
  { id: "sad", label: "Sad", emoji: "😔", color: "bg-indigo-100 text-indigo-600 border-indigo-200" },
  { id: "angry", label: "Angry", emoji: "😠", color: "bg-red-100 text-red-600 border-red-200" },
];

interface MoodSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {MOODS.map((mood) => {
        const isSelected = value === mood.id;
        return (
          <motion.button
            key={mood.id}
            onClick={() => onChange(mood.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            className={cn(
              "relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200",
              isSelected 
                ? `${mood.color} ring-4 ring-offset-2 ring-primary/20 border-transparent shadow-lg` 
                : "bg-card border-border hover:border-primary/50 text-muted-foreground hover:bg-accent/5"
            )}
          >
            <span className="text-4xl mb-3 filter drop-shadow-sm">{mood.emoji}</span>
            <span className="font-medium">{mood.label}</span>
            
            {isSelected && (
              <motion.div 
                layoutId="checkmark"
                className="absolute top-3 right-3 w-5 h-5 bg-current rounded-full flex items-center justify-center"
              >
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
