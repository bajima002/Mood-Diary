import { useState } from "react";
import { Layout } from "@/components/Layout";
import { MoodSelector, MOODS } from "@/components/MoodSelector";
import { useCreateMood, useSuggestMood } from "@/hooks/use-moods";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, Sparkles, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MoodEntry() {
  const [mood, setMood] = useState<string>("");
  const [note, setNote] = useState("");
  const [step, setStep] = useState<"mood" | "note" | "result">("mood");
  const [suggestion, setSuggestion] = useState<{ text: string, action: string, theme: string } | null>(null);

  const { mutateAsync: createMood, isPending: isCreating } = useCreateMood();
  const { mutateAsync: getSuggestion, isPending: isSuggesting } = useSuggestMood();
  const { toast } = useToast();

  const handleNext = () => {
    if (step === "mood" && mood) setStep("note");
  };

  const handleSubmit = async () => {
    if (!mood) return;

    try {
      // 1. Get AI Suggestion first (for better UX - show loading state)
      const suggestionRes = await getSuggestion({ mood, note });
      setSuggestion({
        text: suggestionRes.suggestion,
        action: suggestionRes.recommendedAction,
        theme: suggestionRes.themeColor
      });

      // 2. Save mood to DB
      await createMood({ mood, note });

      setStep("result");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to log mood. Please try again.",
        variant: "destructive",
      });
    }
  };

  const isProcessing = isCreating || isSuggesting;
  const currentMoodObj = MOODS.find(m => m.id === mood);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 relative overflow-hidden">
        
        {/* Dynamic Background based on result theme */}
        <div className={cn(
          "absolute inset-0 transition-colors duration-1000 -z-10",
          step === "result" && suggestion?.theme ? `bg-${suggestion.theme}-50/30` : "bg-transparent"
        )} />

        <AnimatePresence mode="wait">
          {step === "mood" && (
            <motion.div 
              key="mood-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-2xl w-full"
            >
              <h1 className="text-3xl md:text-4xl font-display font-bold text-center mb-2">How are you feeling?</h1>
              <p className="text-muted-foreground text-center mb-10">Select the mood that best matches your current state.</p>
              
              <MoodSelector value={mood} onChange={setMood} />

              <div className="mt-10 flex justify-center">
                <button
                  onClick={handleNext}
                  disabled={!mood}
                  className="px-8 py-4 rounded-full bg-primary text-white font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:scale-100 disabled:shadow-none transition-all flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === "note" && (
            <motion.div 
              key="note-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-xl w-full bg-card p-8 rounded-3xl border border-border shadow-xl"
            >
               <div className="flex items-center gap-4 mb-6">
                 <div className="text-4xl">{currentMoodObj?.emoji}</div>
                 <div>
                   <h2 className="text-2xl font-bold font-display">Add a note (Optional)</h2>
                   <p className="text-muted-foreground text-sm">Why do you feel {currentMoodObj?.label.toLowerCase()}?</p>
                 </div>
               </div>

               <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="I'm feeling this way because..."
                className="w-full h-40 p-4 rounded-xl bg-muted/30 border-2 border-border focus:border-primary focus:ring-0 resize-none transition-all text-lg mb-8 placeholder:text-muted-foreground/50"
               />

               <div className="flex items-center justify-between gap-4">
                 <button 
                   onClick={() => setStep("mood")}
                   className="px-6 py-3 rounded-xl font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                 >
                   Back
                 </button>
                 <button
                   onClick={handleSubmit}
                   disabled={isProcessing}
                   className="flex-1 px-6 py-3 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:bg-primary/90 disabled:opacity-70 transition-all flex items-center justify-center gap-2"
                 >
                   {isProcessing ? (
                     <>
                       <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
                     </>
                   ) : (
                     <>
                       <Sparkles className="w-5 h-5" /> Analyze & Save
                     </>
                   )}
                 </button>
               </div>
            </motion.div>
          )}

          {step === "result" && suggestion && (
            <motion.div 
              key="result-step"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="max-w-2xl w-full"
            >
              {/* Cartoon Theme Card */}
              <div className="bg-card rounded-[2.5rem] p-8 md:p-12 border border-border shadow-2xl relative overflow-hidden">
                {/* Decorative background shapes */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-${suggestion.theme}-400/10 rounded-full blur-3xl -z-10`} />
                
                <div className="text-center mb-10">
                  <div className="inline-block p-4 rounded-full bg-primary/10 text-primary mb-6 animate-bounce">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-display font-bold mb-4">Here's a thought for you</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    "{suggestion.text}"
                  </p>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-6 rounded-2xl border border-primary/10">
                  <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2 text-center">Recommended Activity</h3>
                  <p className="text-lg font-medium text-center">{suggestion.action}</p>
                </div>

                <div className="mt-10 text-center">
                  <button
                    onClick={() => {
                      setStep("mood");
                      setMood("");
                      setNote("");
                    }}
                    className="px-8 py-3 rounded-full border-2 border-border font-bold hover:border-primary hover:text-primary transition-all"
                  >
                    Log Another Mood
                  </button>
                  <p className="mt-4 text-sm text-muted-foreground">
                    <a href="/dashboard" className="hover:underline">Go to Dashboard</a>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
