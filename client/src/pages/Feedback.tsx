import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useCreateFeedback } from "@/hooks/use-feedback";
import { Loader2, Send, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Feedback() {
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const { mutateAsync: submitFeedback, isPending } = useCreateFeedback();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message || rating === 0) return;

    try {
      await submitFeedback({ message, rating });
      toast({
        title: "Thank you!",
        description: "Your feedback helps us improve MoodFlow.",
      });
      setMessage("");
      setRating(0);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit feedback.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full bg-card p-8 rounded-3xl border border-border shadow-lg"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold mb-2">We value your feedback</h1>
            <p className="text-muted-foreground">Tell us about your experience with MoodFlow.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-center">
              <label className="text-sm font-medium">How would you rate your experience?</label>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                  >
                    <Star 
                      className={cn(
                        "w-8 h-8 transition-colors", 
                        star <= rating ? "fill-yellow-400 text-yellow-400" : "text-border hover:text-yellow-200"
                      )} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Your Message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your thoughts, suggestions, or issues..."
                className="w-full h-32 p-4 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-0 resize-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isPending || rating === 0 || !message}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:bg-primary/90 hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all flex items-center justify-center gap-2"
            >
              {isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5" /> Submit Feedback
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </Layout>
  );
}
