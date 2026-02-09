import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, Sparkles, Heart, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/25">
            M
          </div>
          <span className="font-display font-bold text-2xl tracking-tight">MoodFlow</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#about" className="hidden sm:block font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#contact" className="hidden sm:block font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          {isAuthenticated ? (
             <Link href="/dashboard" className="px-5 py-2.5 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
               Go to Dashboard
             </Link>
          ) : (
            <a href="/api/login" className="px-5 py-2.5 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Sign In
            </a>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20 md:py-32 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Mood Analysis</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.1] mb-6 tracking-tight">
              Track your mood. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Heal your mind.
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Monitor your emotional wellbeing, get personalized AI-driven advice, and visualize your mental health journey with beautiful analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={isAuthenticated ? "/dashboard" : "/api/login"}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/90 text-white font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
              >
                {isAuthenticated ? "Go to Dashboard" : "Get Started Now"}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#features"
                className="px-8 py-4 rounded-full bg-card border border-border text-foreground font-bold text-lg hover:bg-accent/5 hover:border-accent/20 transition-all flex items-center justify-center shadow-sm"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          {/* Hero Image / Graphic */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white dark:bg-card/90 rounded-3xl p-6 shadow-2xl border border-white/20 backdrop-blur-sm animate-float">
              {/* Abstract UI Representation */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-display">Daily Insight</h3>
                    <p className="text-sm text-muted-foreground">Today's emotional forecast</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl">😊</div>
                </div>
                <div className="h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl flex items-center justify-center relative overflow-hidden">
                   {/* Fake Chart */}
                   <svg viewBox="0 0 100 40" className="w-full h-full text-primary opacity-50">
                     <path fill="none" stroke="currentColor" strokeWidth="2" d="M0,35 Q20,10 40,25 T80,15 T100,20" />
                   </svg>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <p className="text-sm font-medium">✨ "Take a deep breath and enjoy the sunshine today!"</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements behind */}
            <div className="absolute top-10 -right-10 w-24 h-24 bg-accent rounded-2xl -z-10 opacity-20 rotate-12" />
            <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-primary rounded-full -z-10 opacity-20 blur-xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Why choose MoodFlow?</h2>
            <p className="text-lg text-muted-foreground">We combine modern psychology with beautiful design to help you stay on top of your emotions.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">AI Advice</h3>
              <p className="text-muted-foreground">Get personalized, actionable advice tailored to your current mood state instantly.</p>
            </div>
            <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Emotional Tracking</h3>
              <p className="text-muted-foreground">Log your daily moods and view beautiful visualizations of your emotional journey.</p>
            </div>
            <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-secondary/50 text-secondary-foreground flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Private & Secure</h3>
              <p className="text-muted-foreground">Your emotional data is personal. We keep it secure and private, for your eyes only.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About & Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Get in Touch</h2>
          <p className="text-lg text-muted-foreground mb-10">Have questions or want to learn more about our college project?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-8 text-left">
            <div className="flex-1 bg-card p-8 rounded-3xl border border-border">
              <h3 className="text-xl font-bold mb-2">About Us</h3>
              <p className="text-muted-foreground">
                We are a team of students passionate about mental health awareness. MoodFlow was created to provide a simple, effective tool for college students to manage stress and emotions.
              </p>
            </div>
            <div className="flex-1 bg-card p-8 rounded-3xl border border-border">
              <h3 className="text-xl font-bold mb-2">Contact</h3>
              <p className="text-muted-foreground mb-4">
                Reach out to us for any queries or support.
              </p>
              <a href="mailto:support@moodflow.app" className="text-primary font-semibold hover:underline">
                support@moodflow.app
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border mt-auto">
        <p>© 2024 MoodFlow. Built with love for better mental health.</p>
      </footer>
    </div>
  );
}
