import { useAuth } from "@/hooks/use-auth";
import { Layout } from "@/components/Layout";
import { useMoodStats } from "@/hooks/use-moods";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Loader2, TrendingUp, Calendar, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

export default function Dashboard() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { data: stats, isLoading: isStatsLoading, error } = useMoodStats();

  if (isAuthLoading || isStatsLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="p-8 flex items-center justify-center h-full">
          <div className="text-center max-w-md">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Error loading stats</h2>
            <p className="text-muted-foreground mt-2">{error.message}</p>
          </div>
        </div>
      </Layout>
    );
  }

  const moodData = stats?.moodCounts ? Object.entries(stats.moodCounts).map(([name, value]) => ({ name, value })) : [];

  return (
    <Layout>
      <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl lg:text-4xl font-display font-bold">
              Welcome back, <span className="text-primary">{user?.firstName || 'Friend'}</span>!
            </h1>
            <p className="text-muted-foreground mt-1">Here's your emotional overview for the week.</p>
          </div>
          <Link href="/log-mood" className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 active:translate-y-0">
            Log New Mood
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Total Entries</p>
                <h3 className="text-2xl font-bold font-display">{stats?.totalEntries || 0}</h3>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
          >
             <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Most Frequent</p>
                <h3 className="text-2xl font-bold font-display capitalize">
                  {moodData.sort((a,b) => b.value - a.value)[0]?.name || 'None'}
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-3xl p-6 lg:p-8 border border-border shadow-sm"
          >
            <h3 className="text-xl font-bold font-display mb-6">Mood Distribution</h3>
            <div className="h-64 w-full">
              {moodData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={moodData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {moodData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  No mood data yet
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-3 justify-center">
              {moodData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="capitalize">{entry.name}</span>
                  <span className="text-muted-foreground font-medium">({entry.value})</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent History List */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-3xl p-6 lg:p-8 border border-border shadow-sm flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-display">Recent History</h3>
              <Link href="/history" className="text-sm text-primary font-medium hover:underline">View All</Link>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {stats?.recentMoods && stats.recentMoods.length > 0 ? (
                stats.recentMoods.map((entry) => (
                  <div key={entry.id} className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                    <div className="text-2xl">
                      {entry.mood === 'happy' && '😊'}
                      {entry.mood === 'sad' && '😔'}
                      {entry.mood === 'angry' && '😠'}
                      {entry.mood === 'excited' && '🤩'}
                      {entry.mood === 'calm' && '😌'}
                      {entry.mood === 'tired' && '😴'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-bold capitalize">{entry.mood}</p>
                        <span className="text-xs text-muted-foreground">
                          {entry.createdAt && new Date(entry.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate mt-1">{entry.note || "No note added"}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  No recent entries found.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
