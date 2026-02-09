import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import * as auth from "./models/auth";
import * as chat from "./models/chat";

// Export auth and chat schemas
export * from "./models/auth";
export * from "./models/chat";

// === TABLE DEFINITIONS ===

export const moodEntries = pgTable("mood_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // Links to auth.users.id
  mood: text("mood").notNull(), // happy, sad, angry, cool, etc.
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id"), // Optional: feedback can be anonymous or linked
  message: text("message").notNull(),
  rating: integer("rating").notNull(), // 1-5
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===

export const moodEntriesRelations = relations(moodEntries, ({ one }) => ({
  user: one(auth.users, {
    fields: [moodEntries.userId],
    references: [auth.users.id],
  }),
}));

export const feedbackRelations = relations(feedback, ({ one }) => ({
  user: one(auth.users, {
    fields: [feedback.userId],
    references: [auth.users.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertMoodEntrySchema = createInsertSchema(moodEntries).omit({ 
  id: true, 
  createdAt: true,
  userId: true // Set on backend from session
});

export const insertFeedbackSchema = createInsertSchema(feedback).omit({
  id: true,
  createdAt: true,
  userId: true // Set on backend from session
});

// === EXPLICIT API CONTRACT TYPES ===

// Base types
export type MoodEntry = typeof moodEntries.$inferSelect;
export type InsertMoodEntry = z.infer<typeof insertMoodEntrySchema>;

export type Feedback = typeof feedback.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;

// Request types
export type CreateMoodEntryRequest = InsertMoodEntry;
export type CreateFeedbackRequest = InsertFeedback;

// Response types
export type MoodEntryResponse = MoodEntry;
export type FeedbackResponse = Feedback;

// Analysis/Suggestion types
export type MoodSuggestionRequest = {
  mood: string;
  note?: string;
};

export type MoodSuggestionResponse = {
  suggestion: string;
  recommendedAction: string; // e.g., "Listen to music", "Go for a walk"
  themeColor: string; // Suggest a theme color based on mood
};

export type DashboardStatsResponse = {
  totalEntries: number;
  moodCounts: Record<string, number>;
  recentMoods: MoodEntry[];
};
